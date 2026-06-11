"use client";

import { useState } from "react";
import { demoNotice } from "@/content/site";

export default function DemoNotice() {
  const [dismissed, setDismissed] = useState(false);
  if (!demoNotice || dismissed) return null;
  return (
    <aside className="demo-badge" role="note">
      <p>{demoNotice}</p>
      <button
        type="button"
        aria-label="Dismiss notice"
        onClick={() => setDismissed(true)}
      >
        ×
      </button>
    </aside>
  );
}
