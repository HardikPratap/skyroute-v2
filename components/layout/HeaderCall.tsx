"use client";

import { Phone } from "lucide-react";
import { ContactLink } from "@/components/lead/ContactLink";

/**
 * Header contact CTA. Static phone icon (no animation), opens the
 * admin-configured messaging link (Messenger / Instagram DM / WhatsApp) in a
 * new tab. On phones it's a full-height green square icon button; on >=sm it
 * expands to a labeled "Contact Us" pill.
 */
export function HeaderCall() {
  return (
    <div className="flex shrink-0 items-stretch gap-2 sm:items-center sm:gap-3 sm:py-2.5 sm:pr-4">
      <ContactLink
        aria-label="Contact us"
        className="flex size-14 items-center justify-center overflow-hidden rounded-none bg-green-600 p-0 text-white hover:bg-green-700 sm:h-9 sm:w-auto sm:gap-1.5 sm:self-center sm:rounded-md sm:px-3 sm:text-xs sm:font-semibold"
      >
        <Phone className="size-6 fill-white sm:size-4" aria-hidden />
        <span className="hidden sm:inline">Contact Us</span>
      </ContactLink>
    </div>
  );
}
