"use client";

import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { getConsent, setConsent, gpcEnabled, CONSENT_EVENT } from "@/lib/consent";

function subscribe(cb: () => void) {
  window.addEventListener(CONSENT_EVENT, cb);
  return () => window.removeEventListener(CONSENT_EVENT, cb);
}
function snapshot(): string {
  return JSON.stringify(getConsent());
}
function serverSnapshot(): string {
  return "null";
}

export function ConsentChoices() {
  const raw = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const c = raw === "null" ? null : (JSON.parse(raw) as { analytics: boolean; ads: boolean });
  const gpc = gpcEnabled();

  return (
    <div className="rounded-lg border border-black/10 bg-white p-5">
      <p className="text-sm">
        Current choice:{" "}
        <strong>analytics {c?.analytics ? "on" : "off"}</strong>,{" "}
        <strong>advertising {c?.ads && !gpc ? "on" : "off"}</strong>.
      </p>
      {gpc ? (
        <p className="mt-1 text-xs text-gold-dark">
          Your browser is sending a Global Privacy Control signal — we treat that
          as an opt-out of the sale/sharing of your information.
        </p>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          type="button"
          className="bg-gold text-ink hover:bg-gold-dark"
          onClick={() => setConsent({ analytics: true, ads: true })}
        >
          Accept analytics &amp; advertising
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => setConsent({ analytics: true, ads: false })}
        >
          Do not sell or share (reject ads)
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => setConsent({ analytics: false, ads: false })}
        >
          Reject all
        </Button>
      </div>
    </div>
  );
}
