"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { PhoneInput } from "./PhoneInput";
import { getAttribution } from "@/lib/attribution";
import { CALL_CONSENT_TEXT } from "@/lib/consent-text";
import { normalizeUsPhone } from "@/lib/phone";
import { trackLead } from "@/lib/analytics";
import { site } from "@/lib/site";

export type QuotePrefill = {
  from?: string;
  to?: string;
  depart?: string;
  ret?: string;
  cabin?: number;
  pax?: number;
  trip?: string;
};

type Status = "idle" | "submitting" | "ok" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function QuoteForm({ prefill }: { prefill?: QuotePrefill }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [hp, setHp] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const okRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "ok") okRef.current?.focus();
  }, [status]);

  function validatePhone() {
    if (phone.trim() && normalizeUsPhone(phone) === null) {
      setPhoneError("Enter a valid US phone number.");
      return false;
    }
    setPhoneError("");
    return true;
  }
  function validateEmail() {
    if (email.trim() && !EMAIL_RE.test(email.trim())) {
      setEmailError("Enter a valid email address.");
      return false;
    }
    setEmailError("");
    return true;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    if (!consent) return;
    const emailOk = validateEmail();
    // strict phone gate at submit (also covers Enter-submit with an empty field)
    if (normalizeUsPhone(phone) === null) {
      setPhoneError("Enter a valid US phone number.");
      return;
    }
    setPhoneError("");
    if (!emailOk) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || undefined,
          phone: phone.trim(),
          email: email.trim() || undefined,
          fromCode: prefill?.from,
          toCode: prefill?.to,
          departDate: prefill?.depart,
          returnDate: prefill?.ret,
          cabin: prefill?.cabin,
          pax: prefill?.pax,
          tripType: prefill?.trip,
          source: "quote_form",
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

  if (status === "ok") {
    return (
      <div
        ref={okRef}
        tabIndex={-1}
        role="status"
        className="flex animate-in flex-col items-center gap-3 py-8 text-center outline-none fade-in-0 zoom-in-95 duration-300"
      >
        <CheckCircle2 className="size-10 text-gold-dark" aria-hidden />
        <p className="font-serif text-2xl font-bold">
          Thank You for Your Request
        </p>
        <p className="text-sm text-muted-ink">
          Please expect a call from{" "}
          <span className="font-bold text-ink">{site.phone}</span> within the
          next few minutes.
        </p>
      </div>
    );
  }

  const disabledReason = !phone.trim()
    ? "Enter your phone number to continue."
    : !consent
      ? "Tick the consent box to continue."
      : "";

  return (
    <form onSubmit={submit} noValidate className="space-y-3">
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

      <div className="space-y-1.5">
        <Label htmlFor="q-name">Name (optional)</Label>
        <Input
          id="q-name"
          autoComplete="name"
          placeholder="e.g. John Smith"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="q-phone">Phone *</Label>
        <PhoneInput
          id="q-phone"
          value={phone}
          onChange={(v) => {
            setPhone(v);
            if (phoneError) setPhoneError("");
          }}
          onBlur={validatePhone}
          invalid={!!phoneError}
          describedBy={phoneError ? "q-phone-error" : undefined}
          required
        />
        {phoneError ? (
          <p
            id="q-phone-error"
            role="alert"
            className="flex items-center gap-1 text-xs text-danger"
          >
            <AlertCircle className="size-3.5 shrink-0" aria-hidden />
            {phoneError}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="q-email">Email (optional)</Label>
        <Input
          id="q-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (emailError) setEmailError("");
          }}
          onBlur={validateEmail}
          aria-invalid={!!emailError || undefined}
          aria-describedby={emailError ? "q-email-error" : undefined}
        />
        {emailError ? (
          <p
            id="q-email-error"
            role="alert"
            className="flex items-center gap-1 text-xs text-danger"
          >
            <AlertCircle className="size-3.5 shrink-0" aria-hidden />
            {emailError}
          </p>
        ) : null}
      </div>

      <div className="flex items-start gap-2">
        <Checkbox
          id="q-consent"
          checked={consent}
          onCheckedChange={(checked) => setConsent(checked === true)}
          className="mt-0.5"
        />
        <Label
          htmlFor="q-consent"
          className="text-xs leading-snug font-normal text-muted-ink"
        >
          {CALL_CONSENT_TEXT} See our{" "}
          <Link href="/privacy" className="underline hover:text-gold">
            Privacy Policy
          </Link>
          .
        </Label>
      </div>

      {status === "error" ? (
        <p
          role="alert"
          className="flex items-center gap-1.5 text-sm text-danger"
        >
          <AlertCircle className="size-4 shrink-0" aria-hidden />
          Couldn&apos;t submit — check your connection and try again, or call us.
        </p>
      ) : null}

      <Button
        type="submit"
        aria-busy={status === "submitting"}
        disabled={!consent || !phone.trim() || status === "submitting"}
        className="w-full bg-gradient-to-b from-gold to-gold-dark text-ink shadow-lg shadow-gold/25 ring-1 ring-gold-dark/20 transition hover:-translate-y-px hover:shadow-gold/40"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Sending…
          </>
        ) : status === "error" ? (
          "Try again"
        ) : (
          "Get Free Quotes"
        )}
      </Button>

      {/* stable live region: announces the disabled-reason when it appears */}
      <p
        aria-live="polite"
        className="text-center text-[11px] text-muted-ink"
      >
        {disabledReason && status !== "submitting"
          ? disabledReason
          : "No spam — only phone-exclusive deals. No purchase necessary."}
      </p>
    </form>
  );
}
