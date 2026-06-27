import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Star, Headset } from "lucide-react";
import { findAirport } from "@/lib/airports";
import { cabinLabel } from "@/lib/format";
import { searchStats } from "@/lib/site";
import { QuoteForm } from "@/components/lead/QuoteForm";
import { ModifySearch } from "@/components/flight/ModifySearch";
import { CabinShowcase } from "@/components/flight/CabinShowcase";
import { FareFinder } from "@/components/flight/FareFinder";
import { ContactLink } from "@/components/lead/ContactLink";

export const metadata: Metadata = {
  title: "Your unpublished fare — Travel Solution",
  robots: { index: false, follow: true },
};

// Strict YYYY-MM-DD (rejects rollover like 2026-02-30). Timezone-independent:
// validates calendar fields directly rather than round-tripping through Date().
function validIso(s?: string): string | undefined {
  const m = s ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(s) : null;
  if (!m) return undefined;
  const year = +m[1];
  const month = +m[2];
  const day = +m[3];
  if (month < 1 || month > 12 || day < 1) return undefined;
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return day <= daysInMonth ? s : undefined;
}

function shortDate(s?: string): string | null {
  if (!s) return null;
  return new Date(`${s}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

// Deterministic "discount ID" from the route — stable across refreshes, just a
// reference code for the agent (no real meaning, pure scarcity/trust cue).
function discountId(seed: string): string {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return `TS${(h % 900) + 100}-${(h % 9000) + 1000}`;
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded border border-black/15 px-1.5 py-0.5 text-xs font-semibold text-muted-ink">
      {children}
    </span>
  );
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const sp = await searchParams;

  const cabinRaw = Number(sp.cabin);
  const cabin = [1, 2, 3, 4].includes(cabinRaw) ? cabinRaw : undefined;
  const trip = sp.trip === "oneway" ? "oneway" : "round";
  const pax = Math.min(9, Math.max(1, Math.floor(Number(sp.pax)) || 1));
  const fromA = sp.from ? findAirport(sp.from) : undefined;
  const toA = sp.to ? findAirport(sp.to) : undefined;

  if (!fromA || !toA || fromA.code === toA.code) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-serif text-2xl font-bold">Start your search</h1>
        <p className="mt-2 text-muted-ink">
          Tell us where you&apos;re flying and we&apos;ll find your unpublished
          fare.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-md bg-gold px-5 py-2.5 font-semibold text-ink hover:bg-gold-dark"
        >
          Search flights
        </Link>
      </section>
    );
  }

  const departIso = validIso(sp.depart);
  let retIso = trip === "round" ? validIso(sp.ret) : undefined;
  if (departIso && retIso && retIso < departIso) retIso = undefined;

  const dateLabel =
    trip === "round" && retIso
      ? `${shortDate(departIso)} – ${shortDate(retIso)}`
      : shortDate(departIso) ?? "";

  const tripLabel = trip === "round" ? "round-trip" : "one-way";
  const paxLabel = `${pax} ${pax === 1 ? "Passenger" : "Passengers"}`;
  const discount = discountId(`${fromA.code}${toA.code}${departIso ?? ""}`);

  const prefill = {
    from: fromA.code,
    to: toA.code,
    depart: departIso,
    ret: retIso,
    cabin,
    pax,
    trip,
  };

  return (
    <div className="bg-cream">
      {/* search summary bar */}
      <div className="border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm">
          <span className="font-medium">
            {fromA.city} ({fromA.code}) — {toA.city} ({toA.code})
            <span className="text-muted-ink">
              {dateLabel ? ` | ${dateLabel}` : ""} | {paxLabel}
            </span>
          </span>
          <ModifySearch
            prefill={{
              from: fromA.code,
              to: toA.code,
              depart: departIso,
              ret: retIso,
              cabin,
              pax,
              trip,
            }}
          />
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 lg:grid-cols-[1fr_24rem]">
        {/* LEFT — trust + congratulations + call CTAs */}
        <div className="rounded-lg border border-black/10 bg-white p-6 text-center sm:p-8">
          {/* rating row */}
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm">
            <span className="font-bold">Excellent</span>
            <span className="flex" aria-hidden>
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="size-4 fill-star text-star" />
              ))}
            </span>
            <span className="text-muted-ink">
              Rated by thousands of travelers
            </span>
          </div>

          {/* premium crossfading cabin gallery (drop public/cabin/1..4.jpg) */}
          <CabinShowcase />

          {/* route heading */}
          <h1 className="mt-6 flex items-center justify-center gap-1.5 font-serif text-lg font-bold sm:gap-2 sm:text-3xl">
            <span className="truncate">{fromA.city}</span>
            <Chip>{fromA.code}</Chip>
            <span className="shrink-0 text-gold-dark">→</span>
            <span className="truncate">{toA.city}</span>
            <Chip>{toA.code}</Chip>
          </h1>
          <p className="mt-2 text-sm text-muted-ink">
            {cabinLabel(cabin)} class | {tripLabel} | {paxLabel}
          </p>

          <p className="mt-5 font-serif text-2xl font-bold text-gold-dark">
            Congratulations!
          </p>

          {/* live fare lookup for the exact searched route */}
          <div className="mx-auto max-w-md">
            <FareFinder
              key={`${fromA.code}-${toA.code}-${cabin}-${departIso ?? ""}`}
              from={fromA.code}
              to={toA.code}
              toCity={toA.city}
              cabin={cabin}
              date={departIso}
            />
          </div>


          {/* contact CTAs — both open the messaging link */}
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ContactLink className="inline-flex items-center justify-center gap-2 rounded-md bg-dark px-6 py-3 font-bold text-cream transition hover:opacity-90">
              <MessageCircle className="size-4" aria-hidden />
              Contact Us
            </ContactLink>
            <ContactLink className="inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 font-bold text-ink ring-1 ring-black/15 transition hover:bg-cream">
              Message an Expert
            </ContactLink>
          </div>
        </div>

        {/* RIGHT — phone box + lead form + stats */}
        <div className="rounded-lg border border-black/10 bg-white p-5">
          {/* navy phone / discount-id box */}
          <div className="rounded-lg bg-dark p-4 text-cream">
            <div className="flex items-center gap-3">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/15">
                <Headset className="size-6" aria-hidden />
              </span>
              <div className="leading-tight">
                <ContactLink className="block text-2xl font-extrabold tracking-tight hover:underline">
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

          {/* divider */}
          <div className="my-4 flex items-center gap-3 text-xs font-medium text-muted-ink">
            <span className="h-px flex-1 bg-black/10" />
            or Submit a Request
            <span className="h-px flex-1 bg-black/10" />
          </div>

          {/* what they're requesting (edit via Modify) */}
          <div className="mb-4 flex flex-wrap gap-1.5">
            <Chip>{trip === "round" ? "Round-Trip" : "One-Way"}</Chip>
            <Chip>{paxLabel}</Chip>
            <Chip>{cabinLabel(cabin)}</Chip>
            <Chip>
              {fromA.code} → {toA.code}
            </Chip>
            {dateLabel ? <Chip>{dateLabel}</Chip> : null}
          </div>

          {/* trust at the point of friction */}
          <p className="mb-3 text-xs font-medium text-muted-ink">
            Real human agent · No booking fees · We only call, never spam.
          </p>

          <QuoteForm prefill={prefill} />

          {/* trust stats */}
          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-black/10 pt-4 text-center">
            {searchStats.map((s) => (
              <div key={s.label}>
                <p className="text-lg font-extrabold">{s.value}</p>
                <p className="text-[10px] font-semibold tracking-wide text-muted-ink uppercase">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
