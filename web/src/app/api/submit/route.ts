// Receives the join + funding forms and forwards them to a Slack incoming
// webhook (SUBMISSION_WEBHOOK_URL). Until that env var is set in Vercel,
// submissions are logged server-side only and the user still sees the
// confirmation (matching the previous client-only behaviour).

const KIND_LABELS: Record<string, string> = {
  join: "New request to join the community",
  funding: "New funding expression of interest",
};

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  const { kind, ...fields } = data;
  const heading = KIND_LABELS[String(kind)] ?? "New website submission";
  const lines = Object.entries(fields)
    .filter(([, v]) => typeof v === "string" && v.trim() !== "")
    .map(([k, v]) => `*${k}:* ${String(v).trim()}`);

  const webhook = process.env.SUBMISSION_WEBHOOK_URL;
  if (!webhook) {
    console.warn(`[submit] SUBMISSION_WEBHOOK_URL not set; not delivered:\n${heading}\n${lines.join("\n")}`);
    return Response.json({ ok: true, delivered: false });
  }

  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: `:incoming_envelope: ${heading}\n${lines.join("\n")}` }),
  });
  if (!res.ok) {
    console.error(`[submit] webhook responded ${res.status}`);
    return Response.json({ ok: false }, { status: 502 });
  }
  return Response.json({ ok: true, delivered: true });
}
