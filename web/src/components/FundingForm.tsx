"use client";

import { useState } from "react";
import { submitForm, type FormStatus } from "@/lib/submit";

export default function FundingForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  if (status === "sent") {
    return (
      <div className="confirm-light" role="status">
        <h3>Thank you, we&apos;ve got it.</h3>
        <p>
          We read every expression of interest personally. If we think there&apos;s a fit with a
          funder in our network, we&apos;ll be in touch. We never share your details without asking
          you first.
        </p>
      </div>
    );
  }

  return (
    <form className="form-light" onSubmit={(e) => submitForm(e, "funding", setStatus)}>
      <div className="row">
        <div className="field">
          <label htmlFor="f-name">Name</label>
          <input id="f-name" name="name" required />
        </div>
        <div className="field">
          <label htmlFor="f-email">Email</label>
          <input id="f-email" name="email" type="email" required />
        </div>
      </div>
      <div className="row">
        <div className="field">
          <label htmlFor="f-project">Project or organisation</label>
          <input id="f-project" name="project" />
        </div>
        <div className="field">
          <label htmlFor="f-web">Website or repo</label>
          <input id="f-web" name="website" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-build">What are you building?</label>
        <textarea id="f-build" name="building" required />
      </div>
      <div className="field">
        <label htmlFor="f-stage">Stage</label>
        <select id="f-stage" name="stage" defaultValue="">
          <option value="" disabled>
            Select…
          </option>
          <option>Idea</option>
          <option>Prototype</option>
          <option>Launched</option>
          <option>Actively raising</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-help">What kind of support are you looking for?</label>
        <textarea id="f-help" name="support" />
      </div>
      <button className="submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Register interest"}
      </button>
      {status === "error" && (
        <p className="form-error" role="alert">
          Something went wrong sending that. Please try again in a moment.
        </p>
      )}
      <p className="form-note">
        This is an expression of interest, not an application for committed funding. It helps us
        understand who is building and connect promising work with funders who are interested in
        this field.
      </p>
    </form>
  );
}
