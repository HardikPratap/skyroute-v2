"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Loader2, CheckCircle2, AlertCircle, ArrowRightLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { PhoneInput } from "./PhoneInput";
import { TripTypeTabs } from "@/components/flight/TripTypeTabs";
import { AirportAutocomplete } from "@/components/flight/AirportAutocomplete";
import { getAttribution } from "@/lib/attribution";
import { CALL_CONSENT_TEXT } from "@/lib/consent-text";
import { normalizeUsPhone } from "@/lib/phone";
import { trackLead } from "@/lib/analytics";
import { site } from "@/lib/site";
import type { QuotePrefill } from "./QuoteForm";

type Status = "idle" | "submitting" | "ok" | "error";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CABINS = [
  { v: 1, l: "Economy" },
  { v: 2, l: "Premium" },
  { v: 3, l: "Business" },
];

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * "Get your destination offer" form — editable route + dates + cabin together
 * with the contact fields, all in one card (the request-fare popup). Submits to
 * /api/leads; on success a travel expert calls back (the site's lead model).
 */
export function DestinationOfferForm({ prefill }: { prefill?: QuotePrefill }) {
  const [trip, setTrip] = useState(prefill?.trip ?? "round");
  const [from, setFrom] = useState(prefill?.from ?? "");
  const [to, setTo] = useState(prefill?.to ?? "");
  const [depart, setDepart] = useState(prefill?.depart ?? "");
  const [ret, setRet] = useState(prefill?.ret ?? "");
  const [pax, setPax] = useState(prefill?.pax ?? 1);
  const [cabin, setCabin] = useState(prefill?.cabin ?? 1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [hp, setHp] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [formError, setFormError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const okRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "ok") okRef.current?.focus();
  }, [status]);

  const min = todayIso();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    if (!from || !to || !depart || (trip === "round" && !ret)) {
      setFormError("Choose your route and travel date(s).");
      return;
    }
    if (from === to) {
      setFormError("Origin and destination must be different.");
      return;
    }
    setFormError("");
    if (email.trim() && !EMAIL_RE.test(email.trim())) {
      setEmailError("Enter a valid email address.");
      return;
    }
    setEmailError("");
    if (normalizeUsPhone(phone) === null) {
      setPhoneError("Enter a valid US phone number.");
      return;
    }
    setPhoneError("");
    if (!consent) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || undefined,
          phone: phone.trim(),
          email: email.trim() || undefined,
          fromCode: from,
          toCode: to,
          departDate: depart,
          returnDate: trip === "round" ? ret : undefined,
          cabin,
          pax,
          tripType: trip,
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

      <TripTypeTabs
        value={trip}
        onChange={(v) => {
          setTrip(v);
          if (v !== "round") setRet("");
        }}
      />

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-md border border-input bg-white px-3 py-2">
          <span className="block text-xs font-medium text-muted-ink">
            Passengers
          </span>
          <select
            aria-label="Passengers"
            value={pax}
            onChange={(e) => setPax(Number(e.target.value))}
            className="w-full bg-transparent text-sm font-medium outline-none"
          >
            {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <div className="rounded-md border border-input bg-white px-3 py-2">
          <span className="block text-xs font-medium text-muted-ink">Cabin</span>
          <select
            aria-label="Cabin"
            value={cabin}
            onChange={(e) => setCabin(Number(e.target.value))}
            className="w-full bg-transparent text-sm font-medium outline-none"
          >
            {CABINS.map((c) => (
              <option key={c.v} value={c.v}>
                {c.l}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* From | swap | To on one line to save vertical space */}
      <div className="flex items-stretch gap-2">
        <div className="min-w-0 flex-1 rounded-md border border-input bg-white px-3 py-2">
          <AirportAutocomplete
            label="From"
            value={from}
            onChange={setFrom}
            placeholder="City or airport"
            required
          />
        </div>
        <button
          type="button"
          onClick={() => {
            setFrom(to);
            setTo(from);
          }}
          aria-label="Swap origin and destination"
          className="flex shrink-0 items-center justify-center rounded-md border border-input bg-white px-2 text-muted-ink transition hover:text-ink active:translate-y-px"
        >
          <ArrowRightLeft className="size-4" aria-hidden />
        </button>
        <div className="min-w-0 flex-1 rounded-md border border-input bg-white px-3 py-2">
          <AirportAutocomplete
            label="To"
            value={to}
            onChange={setTo}
            placeholder="City or airport"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <div className="space-y-1">
          <Label htmlFor="off-depart">Departure</Label>
          <Input
            id="off-depart"
            type="date"
            min={min}
            value={depart}
            onChange={(e) => setDepart(e.target.value)}
            className="text-sm"
          />
        </div>
        {trip === "round" ? (
          <div className="space-y-1">
            <Label htmlFor="off-ret">Return</Label>
            <Input
              id="off-ret"
              type="date"
              min={depart || min}
              value={ret}
              onChange={(e) => setRet(e.target.value)}
              className="text-sm"
            />
          </div>
        ) : null}
      </div>

      <div className="space-y-1">
        <Label htmlFor="off-email">Email (optional)</Label>
        <Input
          id="off-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (emailError) setEmailError("");
          }}
          aria-invalid={!!emailError || undefined}
          aria-describedby={emailError ? "off-email-error" : undefined}
        />
        {emailError ? (
          <p
            id="off-email-error"
            role="alert"
            className="flex items-center gap-1 text-xs text-danger"
          >
            <AlertCircle className="size-3.5 shrink-0" aria-hidden />
            {emailError}
          </p>
        ) : null}
      </div>

      <div className="space-y-1">
        <Label htmlFor="off-phone">Phone *</Label>
        <PhoneInput
          id="off-phone"
          value={phone}
          onChange={(v) => {
            setPhone(v);
            if (phoneError) setPhoneError("");
          }}
          invalid={!!phoneError}
          describedBy={phoneError ? "off-phone-error" : undefined}
          required
        />
        {phoneError ? (
          <p
            id="off-phone-error"
            role="alert"
            className="flex items-center gap-1 text-xs text-danger"
          >
            <AlertCircle className="size-3.5 shrink-0" aria-hidden />
            {phoneError}
          </p>
        ) : null}
      </div>

      <div className="space-y-1">
        <Label htmlFor="off-name">Name (optional)</Label>
        <Input
          id="off-name"
          autoComplete="name"
          placeholder="e.g. John Smith"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="flex items-start gap-2">
        <Checkbox
          id="off-consent"
          checked={consent}
          onCheckedChange={(checked) => setConsent(checked === true)}
          className="mt-0.5"
        />
        <Label
          htmlFor="off-consent"
          className="text-xs leading-snug font-normal text-muted-ink"
        >
          {CALL_CONSENT_TEXT} See our{" "}
          <Link href="/privacy" className="underline hover:text-gold">
            Privacy Policy
          </Link>
          .
        </Label>
      </div>

      {formError ? (
        <p role="alert" className="flex items-center gap-1.5 text-sm text-danger">
          <AlertCircle className="size-4 shrink-0" aria-hidden />
          {formError}
        </p>
      ) : null}
      {status === "error" ? (
        <p role="alert" className="flex items-center gap-1.5 text-sm text-danger">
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
        ) : (
          "Get Free Quotes"
        )}
      </Button>

      <p className="text-center text-[11px] text-muted-ink">
        *No spam — only phone-exclusive deals. No purchase necessary.
      </p>
    </form>
  );
}
