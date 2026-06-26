"use client";

import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { useCallbackModal } from "@/components/lead/callback-context";
import { CallRingingIcon } from "./CallRingingIcon";

/**
 * Header contact controls. The phone number is NOT a tel: link — clicking it
 * opens the callback card so the visitor enters their number and an agent calls
 * them back (the site's lead model). On phones the call CTA is a SQUARE icon
 * button showing the ringing-phone animation; on >=sm it expands to the labeled
 * "Free Call Back" button (and the phone number shows alongside).
 */
export function HeaderCall() {
  const { open } = useCallbackModal();

  return (
    <div className="flex shrink-0 items-stretch gap-2 sm:items-center sm:gap-3 sm:py-2.5 sm:pr-4">
      <button
        type="button"
        onClick={() => open("header_phone")}
        aria-label={`Call ${site.phone} — request a free callback`}
        className="hidden items-center self-center font-semibold text-gold-dark transition hover:underline active:translate-y-px sm:flex"
      >
        {site.phone}
      </button>
      {/* mobile: full-height green square, flush right. desktop: labeled pill. */}
      <Button
        type="button"
        onClick={() => open("callback_modal")}
        aria-label="Request a free call back"
        className="flex size-14 items-center justify-center overflow-hidden rounded-none bg-green-600 p-0 text-white hover:bg-green-700 sm:h-9 sm:w-auto sm:gap-1.5 sm:self-center sm:rounded-md sm:px-3 sm:text-xs"
      >
        <CallRingingIcon className="size-7 sm:size-5" />
        <span className="hidden sm:inline">Free Call Back</span>
      </Button>
    </div>
  );
}
