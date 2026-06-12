"use client";

import { useSyncExternalStore } from "react";
import { demoNotice, demoNoticeShort } from "@/content/site";

// Dismissal lives in sessionStorage so the badge stays gone across page
// loads within a visit. Read via useSyncExternalStore: the server snapshot
// says "dismissed", so SSR/hydration render nothing and the badge appears
// only on clients that haven't dismissed it.
const DISMISS_KEY = "demo-notice-dismissed";
let listeners: Array<() => void> = [];

function subscribe(listener: () => void) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

function dismiss() {
  sessionStorage.setItem(DISMISS_KEY, "1");
  listeners.forEach((l) => l());
}

export default function DemoNotice() {
  const dismissed = useSyncExternalStore(
    subscribe,
    () => sessionStorage.getItem(DISMISS_KEY) === "1",
    () => true,
  );

  if (!demoNotice || dismissed) return null;
  return (
    <aside className="demo-badge" role="note">
      <p className="demo-long">{demoNotice}</p>
      <p className="demo-short">{demoNoticeShort}</p>
      <button type="button" aria-label="Dismiss notice" onClick={dismiss}>
        ×
      </button>
    </aside>
  );
}
