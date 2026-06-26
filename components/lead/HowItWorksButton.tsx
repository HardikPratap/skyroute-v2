"use client";

import { useState } from "react";
import { ListChecks, Phone } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { site } from "@/lib/site";
import { useCallbackModal } from "./callback-context";

// Mirrors the SkyLux "How it Works" popup: a numbered 3-step flow with a left
// connector line, then a call CTA. Per the site model the phone CTA opens the
// callback card (we never dial) — so it closes this modal and opens that one.
const STEPS: { title: string; body: React.ReactNode }[] = [
  {
    title: "Get in touch with an expert",
    body: "Complete the request form or tap the number below to speak with one of our travel experts.",
  },
  {
    title: "Receive options",
    body: "Detailed itineraries, reasonable rates, and best-matching flights — by phone or email.",
  },
  {
    title: "Choose and travel",
    body: "Confirm your seat, pay securely by phone with your agent, and get your e-tickets by email.",
  },
];

export function HowItWorksButton({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const { open: openCallback } = useCallbackModal();

  function callBack() {
    setOpen(false);
    openCallback("how_it_works");
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          className ??
          "inline-flex min-h-11 items-center gap-2 rounded-md border border-cream/30 px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-cream/10 active:translate-y-px"
        }
      >
        <ListChecks className="size-4" aria-hidden />
        How to Book
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[88vh] max-w-md overflow-y-auto">
          <DialogTitle className="text-center font-serif text-3xl font-normal">
            How it Works?
          </DialogTitle>
          <DialogDescription className="sr-only">
            Three simple steps: get in touch with an expert, receive options,
            then choose and travel.
          </DialogDescription>

          <ol className="mt-6 space-y-6">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                {/* number + connector line down to the next step */}
                <div className="flex flex-col items-center">
                  <span className="text-lg font-bold text-ink">{i + 1}.</span>
                  {i < STEPS.length - 1 ? (
                    <span className="mt-1 w-px flex-1 bg-black/15" aria-hidden />
                  ) : null}
                </div>
                <div className="pb-1">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-ink">
                    {s.body}
                    {i === 0 ? (
                      <>
                        {" "}
                        <button
                          type="button"
                          onClick={callBack}
                          className="font-semibold text-gold-dark underline underline-offset-2 hover:text-ink"
                        >
                          {site.phone}
                        </button>
                      </>
                    ) : null}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 border-t border-black/10 pt-5 text-center">
            <p className="font-medium text-ink">
              Need instant help? Call for a deal right now
            </p>
            <button
              type="button"
              onClick={callBack}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-dark px-4 py-3.5 text-lg font-bold text-cream transition hover:opacity-90 active:translate-y-px"
            >
              <Phone className="size-5" aria-hidden />
              {site.phone}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
