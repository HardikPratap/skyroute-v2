"use client";

import { useState, useTransition, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, Loader2, ArrowRightLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TripTypeTabs } from "./TripTypeTabs";
import { AirportAutocomplete } from "./AirportAutocomplete";
import { DateRangePicker } from "./DateRangePicker";

const CABINS = [
  { v: 1, l: "Economy" },
  { v: 2, l: "Premium" },
  { v: 3, l: "Business" },
];

export type SearchPrefill = {
  from?: string;
  to?: string;
  depart?: string;
  ret?: string;
  pax?: number;
  cabin?: number;
  trip?: string;
};

export function SearchWidget({
  prefill,
  onDone,
  onDark,
}: {
  prefill?: SearchPrefill;
  onDone?: () => void;
  onDark?: boolean;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [trip, setTrip] = useState(prefill?.trip ?? "round");
  const [from, setFrom] = useState(prefill?.from ?? "");
  const [to, setTo] = useState(prefill?.to ?? "");
  const [depart, setDepart] = useState(prefill?.depart ?? "");
  const [ret, setRet] = useState(prefill?.ret ?? "");
  const [pax, setPax] = useState(prefill?.pax ?? 1);
  const [cabin, setCabin] = useState(prefill?.cabin ?? 1);
  const [error, setError] = useState("");
  const toRef = useRef<HTMLInputElement>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (isPending) return;
    if (!from || !to || !depart || (trip === "round" && !ret)) {
      setError("Please choose where you're flying and your date(s).");
      return;
    }
    if (from === to) {
      setError("Origin and destination must be different.");
      return;
    }
    setError("");
    const params = new URLSearchParams({
      from,
      to,
      depart,
      cabin: String(cabin),
      pax: String(pax),
      trip,
    });
    if (trip === "round") params.set("ret", ret);
    startTransition(() => {
      router.push(`/search?${params.toString()}`);
      onDone?.();
    });
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-xl p-0 text-ink sm:p-0"
    >
      <TripTypeTabs
        value={trip}
        onDark={onDark}
        onChange={(v) => {
          setTrip(v);
          if (v !== "round") setRet(""); // one-way has no return date
        }}
      />

      <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-stretch">
        {/* From | swap | To — side by side (SkyLux-style) on every width */}
        <div className="flex items-stretch gap-2 lg:flex-[2]">
          <div className="flex min-w-0 flex-1 flex-col justify-center rounded-md border border-input bg-white px-3 py-2">
            <AirportAutocomplete
              label="From"
              value={from}
              onChange={setFrom}
              onSelect={() => {
                if (!to) toRef.current?.focus();
              }}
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
          <div className="flex min-w-0 flex-1 flex-col justify-center rounded-md border border-input bg-white px-3 py-2">
            <AirportAutocomplete
              label="To"
              value={to}
              onChange={setTo}
              inputRef={toRef}
              alignRight
              placeholder="City or airport"
              required
            />
          </div>
        </div>

        <div className="lg:flex-[2.4]">
          <DateRangePicker
            trip={trip}
            depart={depart}
            ret={ret}
            onChange={(v) => {
              setDepart(v.depart);
              setRet(v.ret);
            }}
          />
        </div>

        <div className="flex flex-col justify-center rounded-md border border-input bg-white px-3 py-2 lg:flex-1">
          <span className="block text-xs font-medium text-muted-ink">
            Passengers / Cabin
          </span>
          <div className="flex gap-2 text-base font-medium sm:text-sm">
            <select
              aria-label="Passengers"
              value={pax}
              onChange={(e) => setPax(Number(e.target.value))}
              className="bg-transparent outline-none"
            >
              {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            <span className="text-muted-ink">|</span>
            <select
              aria-label="Cabin"
              value={cabin}
              onChange={(e) => setCabin(Number(e.target.value))}
              className="bg-transparent outline-none"
            >
              {CABINS.map((c) => (
                <option key={c.v} value={c.v}>
                  {c.l}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Button
          type="submit"
          aria-busy={isPending}
          disabled={isPending}
          className="min-h-12 bg-gradient-to-b from-gold to-gold-dark text-ink shadow-lg shadow-gold/25 ring-1 ring-gold-dark/20 transition hover:-translate-y-px hover:shadow-gold/40 lg:h-auto lg:w-40 lg:self-stretch"
        >
          {isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Searching…
            </>
          ) : (
            <>
              <Search className="size-4" aria-hidden />
              Search Flight
            </>
          )}
        </Button>
      </div>

      {error ? (
        <p className={`mt-2 text-sm ${onDark ? "text-red-200" : "text-danger"}`}>
          {error}
        </p>
      ) : null}
    </form>
  );
}
