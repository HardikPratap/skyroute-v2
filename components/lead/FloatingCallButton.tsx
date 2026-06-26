"use client";

import { useSyncExternalStore } from "react";
import { PhoneCall } from "lucide-react";
import { useCallbackModal } from "./callback-context";
import { getConsent, CONSENT_EVENT } from "@/lib/consent";

function subscribe(callback: () => void) {
  window.addEventListener(CONSENT_EVENT, callback);
  return () => window.removeEventListener(CONSENT_EVENT, callback);
}
function getSnapshot(): "undecided" | "decided" {
  return getConsent() === null ? "undecided" : "decided";
}
function getServerSnapshot(): "undecided" {
  return "undecided";
}

export function FloatingCallButton() {
  const { open } = useCallbackModal();
  // The CookieBanner (z-50, full-width bottom) overlaps this button (z-40) on
  // first visit. Stay hidden until the visitor has dismissed the banner.
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (consent === "undecided") return null;

  return (
    <button
      type="button"
      onClick={() => open("floating_button")}
      aria-label="Request a free call back — better deals are just a call away"
      className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex animate-in items-center gap-2.5 rounded-full bg-dark py-2 pr-2 pl-4 text-cream shadow-lg transition fade-in-0 slide-in-from-bottom-4 duration-slow ease-emphasized active:translate-y-px sm:right-6"
    >
      <span className="text-left leading-tight">
        <span className="block text-xs font-bold">
          Better Deals, Just a Call Away
        </span>
        <span className="block text-[10px] text-cream/70">
          Call &amp; save up to 40%
        </span>
      </span>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-dark transition group-hover:scale-105">
        <PhoneCall className="size-5 animate-blink" aria-hidden />
      </span>
    </button>
  );
}
