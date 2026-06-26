"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Phone, PhoneCall, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { site } from "@/lib/site";
import { getAttribution } from "@/lib/attribution";
import { normalizeUsPhone } from "@/lib/phone";
import { CALL_CONSENT_TEXT } from "@/lib/consent-text";
import { trackLead } from "@/lib/analytics";
import type { CallbackSource } from "./callback-context";
import { ReviewBadge } from "./ReviewBadge";

type Status = "idle" | "submitting" | "ok" | "error";

export function CallbackModal({
  open,
  onOpenChange,
  source = "callback_modal",
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  source?: CallbackSource;
}) {
  const [phone, setPhone] = useState("");
  const [hp, setHp] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const okRef = useRef<HTMLDivElement>(null);

  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    },
    []
  );

  // On success, move focus to the confirmation so screen-reader/keyboard users
  // land on the result instead of staying on the now-hidden form.
  useEffect(() => {
    if (status === "ok") okRef.current?.focus();
  }, [status]);

  function handleOpenChange(next: boolean) {
    onOpenChange(next);
    if (resetTimer.current) clearTimeout(resetTimer.current);
    if (!next) {
      resetTimer.current = setTimeout(() => {
        setPhone("");
        setStatus("idle");
        setPhoneError("");
      }, 200);
    }
  }

  function validatePhone() {
    if (phone.trim() && normalizeUsPhone(phone) === null) {
      setPhoneError("Enter a valid US phone number.");
      return false;
    }
    setPhoneError("");
    return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    if (normalizeUsPhone(phone) === null) {
      setPhoneError("Enter a valid US phone number.");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/callback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: phone.trim(),
          source,
          callConsent: true,
          attribution: getAttribution(),
          website: hp,
        }),
      });
      if (!res.ok) throw new Error(`request failed: ${res.status}`);
      setStatus("ok");
      trackLead();
    } catch {
      setStatus("error");
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md">
        <DialogDescription className="sr-only">
          Call us 24/7, or enter your phone number and a travel expert will call
          you back with your fare.
        </DialogDescription>
        {status === "ok" ? (
          <div
            ref={okRef}
            tabIndex={-1}
            role="status"
            className="flex animate-in flex-col items-center gap-3 py-8 text-center outline-none fade-in-0 zoom-in-95 duration-300"
          >
            <CheckCircle2
              className="size-10 text-gold-dark duration-slow motion-safe:animate-in motion-safe:zoom-in-50"
              aria-hidden
            />
            <DialogTitle className="font-serif text-2xl font-bold">
              Thank You for Your Request
            </DialogTitle>
            <p className="text-sm text-muted-ink">
              Please expect a call from{" "}
              <span className="font-bold text-ink">{site.phone}</span> within
              the next few minutes.
            </p>
            <Button
              type="button"
              onClick={() => handleOpenChange(false)}
              className="mt-2 bg-dark text-cream hover:opacity-90"
            >
              Done
            </Button>
          </div>
        ) : (
          <>
            <DialogTitle className="text-center font-serif text-2xl font-bold">
              Call to speak 24/7
            </DialogTitle>

            <div className="mt-2 flex justify-center">
              <ReviewBadge />
            </div>

            <a
              href={site.phoneTel}
              className="mt-3 flex items-center justify-center gap-2 rounded-md bg-dark px-4 py-3.5 text-lg font-bold text-cream transition hover:opacity-90"
            >
              <Phone className="size-5" aria-hidden />
              {site.phone}
            </a>

            {/* QR is a desktop→phone handoff; meaningless on a phone, so hide it */}
            <div className="mt-4 hidden items-center justify-center gap-5 sm:flex">
              <div className="rounded-md bg-white p-1.5 ring-1 ring-black/10">
                <QRCodeSVG value={site.phoneTel} size={92} />
              </div>
              <p className="font-serif text-2xl font-bold leading-none tracking-tight">
                SCAN
                <br />
                TO CALL
              </p>
            </div>

            <div className="my-4 flex items-center gap-3 text-xs uppercase tracking-wide text-muted-ink">
              <span className="h-px flex-1 bg-black/10" />
              or
              <span className="h-px flex-1 bg-black/10" />
            </div>

            <p className="text-center font-serif text-xl font-bold">
              Request a Free Callback
            </p>
            <p className="mt-1 text-center text-sm text-muted-ink">
              Get a call from a travel expert with free advice within minutes.
            </p>

            <form onSubmit={handleSubmit} className="mt-3">
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                value={hp}
                onChange={(e) => setHp(e.target.value)}
                className="hidden"
              />
              <div className="flex gap-2">
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-input px-3 text-sm font-medium text-muted-ink">
                  <span className="text-base leading-none">🇺🇸</span>
                  +1
                </span>
                <Input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  placeholder="Enter Phone"
                  aria-label="Phone number"
                  aria-invalid={!!phoneError || undefined}
                  aria-describedby={phoneError ? "cb-phone-error" : undefined}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (phoneError) setPhoneError("");
                  }}
                  onBlur={validatePhone}
                />
                <Button
                  type="submit"
                  aria-label="Request callback"
                  aria-busy={status === "submitting"}
                  disabled={status === "submitting"}
                  className="bg-dark text-cream hover:opacity-90"
                >
                  {status === "submitting" ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                  ) : (
                    <PhoneCall className="size-4" aria-hidden />
                  )}
                </Button>
              </div>
              {phoneError ? (
                <p
                  id="cb-phone-error"
                  role="alert"
                  className="mt-1 flex items-center gap-1 text-xs text-danger"
                >
                  <AlertCircle className="size-3.5 shrink-0" aria-hidden />
                  {phoneError}
                </p>
              ) : null}
              {status === "error" ? (
                <p
                  role="alert"
                  className="mt-1 flex items-center gap-1.5 text-sm text-danger"
                >
                  <AlertCircle className="size-4 shrink-0" aria-hidden />
                  <span>
                    Couldn&apos;t submit — please call us at{" "}
                    <a href={site.phoneTel} className="font-semibold underline">
                      {site.phone}
                    </a>
                    .
                  </span>
                </p>
              ) : null}
            </form>

            <p className="mt-3 text-[11px] leading-snug text-muted-ink">
              *One of our travel agents will call you back within the next few
              minutes. {CALL_CONSENT_TEXT} See our{" "}
              <Link href="/privacy" className="underline hover:text-gold">
                Privacy Policy
              </Link>
              . No spam &amp; 100% data safety.
            </p>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
