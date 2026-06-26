"use client";

import { useEffect, useState } from "react";
import { Plane } from "lucide-react";
import { formatMoney } from "@/lib/format";
import { RequestFareModal } from "@/components/lead/RequestFareModal";

type FareState =
  | { status: "loading" }
  | {
      status: "ok";
      referenceCents: number;
      priceCents: number;
      discountPct: number;
      airline: string | null;
      airlineLogo: string | null;
    }
  | { status: "unavailable" };

export function FareFinder({
  from,
  to,
  toCity,
  cabin,
  date,
}: {
  from: string;
  to: string;
  toCity: string;
  cabin?: number;
  date?: string;
}) {
  const [state, setState] = useState<FareState>({ status: "loading" });
  const [pct, setPct] = useState(8);

  useEffect(() => {
    let alive = true;
    // ease the progress toward ~92% while the request is in flight
    const tick = setInterval(() => {
      setPct((p) => (p < 92 ? p + Math.max(1, Math.round((92 - p) / 9)) : p));
    }, 200);

    const params = new URLSearchParams({ from, to, cabin: String(cabin ?? 1) });
    if (date) params.set("date", date);

    fetch(`/api/fare?${params.toString()}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("bad status"))))
      .then((d) => {
        if (!alive) return;
        clearInterval(tick);
        setPct(100);
        if (d?.available) {
          setState({
            status: "ok",
            referenceCents: d.referenceCents,
            priceCents: d.priceCents,
            discountPct: d.discountPct,
            airline: d.airline ?? null,
            airlineLogo: d.airlineLogo ?? null,
          });
        } else {
          setState({ status: "unavailable" });
        }
      })
      .catch(() => {
        if (!alive) return;
        clearInterval(tick);
        setState({ status: "unavailable" });
      });

    return () => {
      alive = false;
      clearInterval(tick);
    };
  }, [from, to, cabin, date]);

  if (state.status === "loading") {
    return (
      <div className="mt-4">
        <div className="mb-1 text-right text-sm font-bold text-muted-ink">
          {pct}
          <span className="align-super text-[10px]">%</span>
        </div>
        <div className="relative h-px bg-black/15">
          <div
            className="absolute inset-y-0 left-0 bg-gold-dark transition-[width] duration-base ease-standard"
            style={{ width: `${pct}%` }}
          />
          <Plane
            aria-hidden
            className="absolute -top-2 size-4 -translate-x-1/2 text-ink transition-[left] duration-base ease-standard"
            style={{ left: `${pct}%` }}
          />
        </div>
        <p className="mt-2 text-center text-sm font-medium text-muted-ink">
          Searching best price…
        </p>
      </div>
    );
  }

  if (state.status === "unavailable") {
    return (
      <div className="mt-4 animate-in rounded-md bg-cream/70 px-4 py-3 text-sm text-ink fade-in-0 ring-1 ring-black/5 duration-slow">
        We&apos;ll confirm your {toCity} fare by phone — unpublished economy
        &amp; business class rates are often well below published prices, subject
        to availability.
        <div className="mt-3">
          <RequestFareModal
            prefill={{ from, to, depart: date, cabin, trip: "round" }}
            routeLabel={`Flights to ${toCity}`}
            className="inline-flex items-center gap-1.5 rounded-md bg-dark px-4 py-2 text-sm font-bold text-cream transition hover:opacity-90 active:translate-y-px"
          >
            Get my fare by phone
          </RequestFareModal>
        </div>
      </div>
    );
  }

  const pct_off = state.discountPct;
  const airlineName = state.airline?.trim() || null;
  return (
    <>
      <p className="mt-4 flex animate-in items-center justify-center gap-2 text-center font-serif text-lg font-bold fade-in-0 duration-slow sm:text-xl">
        {state.airlineLogo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={state.airlineLogo}
            alt={airlineName ?? "airline"}
            className="h-6 w-auto shrink-0 object-contain"
          />
        ) : (
          <Plane className="size-5 shrink-0 text-gold-dark" aria-hidden />
        )}
        Your {airlineName ? `${airlineName} ` : ""}unpublished fare is
      </p>
      <div className="mt-3 animate-in rounded-lg border border-black/10 bg-white p-4 text-left fade-in-0 zoom-in-95 duration-slow">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="font-serif text-3xl font-bold">
              {formatMoney(state.priceCents)}
            </p>
            {state.referenceCents > state.priceCents ? (
              <p className="text-sm">
                <span className="text-muted-ink line-through">
                  {formatMoney(state.referenceCents)}
                </span>{" "}
                <span className="font-semibold text-gold-dark">
                  save {pct_off}%
                </span>
              </p>
            ) : null}
          </div>
          <RequestFareModal
            prefill={{ from, to, depart: date, cabin, trip: "round" }}
            routeLabel={`Flights to ${toCity}`}
            className="shrink-0 rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-gold-dark active:translate-y-px"
          >
            Get Free Quote
          </RequestFareModal>
        </div>
      </div>
    </>
  );
}
