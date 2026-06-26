"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getConsent, setConsent, CONSENT_EVENT } from "@/lib/consent";

function subscribe(callback: () => void) {
  window.addEventListener(CONSENT_EVENT, callback);
  return () => window.removeEventListener(CONSENT_EVENT, callback);
}

// Primitive snapshot keeps useSyncExternalStore referentially stable.
function getSnapshot(): "undecided" | "decided" {
  return getConsent() === null ? "undecided" : "decided";
}

function getServerSnapshot(): "undecided" {
  return "undecided";
}

export function CookieBanner() {
  const status = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  if (status === "decided") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 animate-in border-t border-white/10 bg-dark/95 text-cream backdrop-blur fade-in-0 slide-in-from-bottom-4 duration-base ease-standard">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-cream/80">
          We use cookies for analytics and advertising. Nothing loads until you
          choose. See our{" "}
          <Link href="/privacy" className="underline hover:text-gold">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/privacy-choices" className="underline hover:text-gold">
            Your Privacy Choices
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <Button
            type="button"
            variant="outline"
            className="border-cream/30 bg-transparent text-cream hover:bg-white/10 hover:text-cream"
            onClick={() => setConsent({ analytics: false, ads: false })}
          >
            Reject all
          </Button>
          <Button
            type="button"
            className="bg-gold text-ink hover:bg-gold-dark"
            onClick={() => setConsent({ analytics: true, ads: true })}
          >
            Accept all
          </Button>
        </div>
      </div>
    </div>
  );
}
