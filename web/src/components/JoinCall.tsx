"use client";

import { useState } from "react";
import { callToBuild } from "@/content/site";
import { emphasise } from "@/lib/emphasis";
import { submitForm, type FormStatus } from "@/lib/submit";

export default function JoinCall() {
  const [status, setStatus] = useState<FormStatus>("idle");

  return (
    <section id="join" className="call">
      <div className="wrap">
        <div className="callpanel">
          <div>
            <span className="eyebrow">The call</span>
            <h2 className="section-title call-title">{emphasise(callToBuild.heading)}</h2>
            <p className="call-body">{callToBuild.body}</p>
          </div>

          {status === "sent" ? (
            <div className="form confirm" role="status">
              <p>
                Thank you for registering your interest. We read every application personally. If
                it&apos;s a fit, you&apos;ll hear from us soon with an invite to the community.
              </p>
            </div>
          ) : (
            <form className="form" onSubmit={(e) => submitForm(e, "join", setStatus)}>
              <div className="form-row">
                <input name="name" aria-label="Name" placeholder="Name" required />
                <input name="email" aria-label="Email" type="email" placeholder="Email" required />
              </div>
              <input name="link" aria-label="LinkedIn or site" placeholder="LinkedIn or site" />
              <select name="role" aria-label="I am a…" defaultValue="" required>
                <option value="" disabled>
                  I am a…
                </option>
                <option>Builder / Founder</option>
                <option>Researcher</option>
                <option>Funder</option>
                <option>Just interested</option>
              </select>
              <textarea
                name="why"
                aria-label="Why are you interested?"
                placeholder="Why are you interested?"
              />
              <button className="submit" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Request to join"}
              </button>
              {status === "error" && (
                <p className="form-error" role="alert">
                  Something went wrong sending that. Please try again in a moment.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
