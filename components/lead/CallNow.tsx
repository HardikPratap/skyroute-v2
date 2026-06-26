"use client";

import { cn } from "@/lib/utils";
import { useCallbackModal, type CallbackSource } from "./callback-context";

/**
 * Generic "click to open the callback card" button. Used wherever a phone
 * number or call CTA appears — per the site model, tapping the number opens the
 * lead form instead of dialing. Style is fully controlled by className.
 */
export function CallNow({
  source = "callback_modal",
  className,
  children,
}: {
  source?: CallbackSource;
  className?: string;
  children: React.ReactNode;
}) {
  const { open } = useCallbackModal();
  return (
    <button
      type="button"
      onClick={() => open(source)}
      className={cn("transition active:translate-y-px", className)}
    >
      {children}
    </button>
  );
}
