"use client";

import { useState } from "react";

export default function FundingForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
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
    <form
      className="form-light"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="row">
        <div className="field">
          <label htmlFor="f-name">Name</label>
          <input id="f-name" required />
        </div>
        <div className="field">
          <label htmlFor="f-email">Email</label>
          <input id="f-email" type="email" required />
        </div>
      </div>
      <div className="row">
        <div className="field">
          <label htmlFor="f-project">Project or organisation</label>
          <input id="f-project" />
        </div>
        <div className="field">
          <label htmlFor="f-web">Website or repo</label>
          <input id="f-web" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-build">What are you building?</label>
        <textarea id="f-build" required />
      </div>
      <div className="field">
        <label htmlFor="f-stage">Stage</label>
        <select id="f-stage" defaultValue="">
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
        <textarea id="f-help" />
      </div>
      <button className="submit" type="submit">
        Register interest
      </button>
      <p className="form-note">
        This is an expression of interest, not an application for committed funding. It helps us
        understand who is building and connect promising work with funders who are interested in
        this field.
      </p>
    </form>
  );
}
