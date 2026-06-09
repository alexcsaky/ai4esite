"use client";

import { useState } from "react";
import { callToBuild } from "@/content/site";
import { emphasise } from "@/lib/emphasis";

export default function JoinCall() {
  const [sent, setSent] = useState(false);

  return (
    <section id="join" className="call">
      <div className="wrap">
        <div className="callpanel">
          <div>
            <span className="eyebrow">The call</span>
            <h2 className="section-title call-title">{emphasise(callToBuild.heading, "you")}</h2>
            <p className="call-body">{callToBuild.body}</p>
          </div>

          {sent ? (
            <div className="form confirm" role="status">
              <p>
                Thank you for registering your interest. We read every application personally. If
                it&apos;s a fit, you&apos;ll hear from us soon with an invite to the community.
              </p>
            </div>
          ) : (
            <form
              className="form"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div className="form-row">
                <input aria-label="Name" placeholder="Name" required />
                <input aria-label="Email" type="email" placeholder="Email" required />
              </div>
              <input aria-label="LinkedIn or site" placeholder="LinkedIn or site" />
              <select aria-label="I am a…" defaultValue="">
                <option value="" disabled>
                  I am a…
                </option>
                <option>Builder / Founder</option>
                <option>Researcher</option>
                <option>Funder</option>
                <option>Just interested</option>
              </select>
              <textarea aria-label="Why are you interested?" placeholder="Why are you interested?" />
              <button className="submit" type="submit">
                Request to join
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
