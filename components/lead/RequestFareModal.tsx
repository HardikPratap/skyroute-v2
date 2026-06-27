"use client";

import { useState } from "react";
import { Headset } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ContactLink } from "./ContactLink";
import { type QuotePrefill } from "./QuoteForm";
import { DestinationOfferForm } from "./DestinationOfferForm";
import { AgentVideo } from "./AgentVideo";
import { ReviewBadge } from "./ReviewBadge";

// Deterministic "Discount ID" from the route — a stable reference code for the
// agent (pure trust/scarcity cue, no real meaning). Mirrors the search page.
function discountId(seed: string): string {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return `TS${(h % 900) + 100}-${(h % 9000) + 1000}`;
}

/**
 * "Request this fare" popup. Clicking the trigger opens a dialog with a phone +
 * Discount ID header and the prefilled QuoteForm — the visitor submits and an
 * expert calls back (the site's lead model). Used anywhere a fare can be
 * requested (results list, live fare finder).
 */
export function RequestFareModal({
  prefill,
  routeLabel,
  className,
  children,
}: {
  prefill?: QuotePrefill;
  routeLabel?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const discount = discountId(`${prefill?.from ?? ""}${prefill?.to ?? ""}` || "TS");

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md gap-2 p-3 sm:gap-3 sm:p-4">
          <DialogTitle className="text-center font-serif text-xl font-bold sm:text-2xl">
            Get your destination offer
          </DialogTitle>
          <DialogDescription className="sr-only">
            Submit your number and a travel expert will call you back with your
            unpublished fare.
          </DialogDescription>

          {/* inner scroll area — the close X stays pinned to the dialog (which
              does not scroll), so it's always visible on a tall popup */}
          <div className="-mr-1 max-h-[68vh] overflow-y-auto pr-1">
            {/* rich trust row — ambient expert video + green review badge */}
            <div className="flex items-center gap-3">
              <AgentVideo className="size-16 sm:size-20" />
              <div>
                <ReviewBadge />
                <p className="mt-1 text-xs text-muted-ink">
                  Talk to a real US-based travel expert — no bots, no booking
                  engines.
                </p>
              </div>
            </div>

            {/* navy phone + Discount ID header (display only; the form is the action) */}
            <div className="mt-2 rounded-lg bg-dark p-3 text-cream sm:p-4">
              <div className="flex items-center gap-3">
                <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-white/15 sm:size-12">
                  <Headset className="size-5 sm:size-6" aria-hidden />
                  <span className="absolute -bottom-1 rounded-full bg-gold px-1.5 text-[9px] font-bold text-ink">
                    24/7
                  </span>
                </span>
                <div className="leading-tight">
                  <ContactLink className="block text-xl font-extrabold tracking-tight hover:underline">
                    Contact Us
                  </ContactLink>
                  <span className="text-xs font-medium">
                    Your Discount ID{" "}
                    <strong className="rounded bg-white/90 px-1.5 py-0.5 text-ink">
                      {discount}
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            {routeLabel ? (
              <p className="mt-2 text-center text-sm font-semibold text-ink">
                {routeLabel}
              </p>
            ) : null}

            <div className="my-3 flex items-center gap-3 text-xs font-medium text-muted-ink">
              <span className="h-px flex-1 bg-black/10" />
              or submit a request
              <span className="h-px flex-1 bg-black/10" />
            </div>

            <DestinationOfferForm prefill={prefill} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
