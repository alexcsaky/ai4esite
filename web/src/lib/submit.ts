import type { FormEvent } from "react";

export type FormStatus = "idle" | "sending" | "sent" | "error";

// Serialises the form's named fields and posts them to /api/submit.
export async function submitForm(
  e: FormEvent<HTMLFormElement>,
  kind: "join" | "funding",
  setStatus: (s: FormStatus) => void,
) {
  e.preventDefault();
  const fields = Object.fromEntries(new FormData(e.currentTarget));
  setStatus("sending");
  try {
    const res = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, ...fields }),
    });
    if (!res.ok) throw new Error(`submit failed: ${res.status}`);
    setStatus("sent");
  } catch {
    setStatus("error");
  }
}
