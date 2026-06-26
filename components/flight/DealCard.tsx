import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PriceTag } from "./PriceTag";
import { cabinLabel } from "@/lib/format";
import { dealPriceCents, type DealView } from "@/lib/deals-seed";
import { destinationImage } from "@/lib/images";

function formatDuration(min?: number | null): string | null {
  if (!min) return null;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h}h ${m}m`;
}

// Deterministic hue per destination so cards look distinct even before any
// real photo is shipped (drop public/destinations/{IATA}.jpg to override).
function hueFor(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % 360;
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded bg-cream px-2 py-0.5 text-[11px] font-medium text-muted-ink">
      {children}
    </span>
  );
}

export function DealCard({ deal }: { deal: DealView }) {
  const href = `/search?from=${deal.fromCode}&to=${deal.toCode}&cabin=${deal.cabin}&trip=oneway`;
  const dur = formatDuration(deal.durationMin);
  const hue = hueFor(deal.toCode);
  const img = destinationImage(deal.toCode);
  const stops =
    deal.stops === 0
      ? "Nonstop"
      : deal.stops === 1
        ? "1 stop"
        : `${deal.stops} stops`;

  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border border-black/10 bg-white transition duration-base hover:-translate-y-0.5 hover:border-gold/30 hover:shadow-md">
      {/* Destination header. Drop public/destinations/{IATA}.jpg to add a photo;
          until then a per-route tinted panel + scrim shows (no broken image). */}
      <div
        className="relative flex h-28 items-end overflow-hidden p-3"
        style={{ backgroundColor: `hsl(${hue} 38% 16%)` }}
        aria-hidden
      >
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-base ease-standard group-hover:scale-[1.05]"
          style={{
            backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.72), rgba(0,0,0,0.12))${
              img ? `, url(${img})` : ""
            }`,
          }}
        />
        <span className="relative font-serif text-lg font-bold text-cream drop-shadow-sm">
          {deal.toCity}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-sm font-semibold">
          <span>
            {deal.fromCity} → {deal.toCity}
          </span>
          <span className="font-mono text-xs text-muted-ink">
            {deal.fromCode}–{deal.toCode}
          </span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <Chip>{cabinLabel(deal.cabin)}</Chip>
          {dur ? <Chip>{dur}</Chip> : null}
          <Chip>{stops}</Chip>
          {deal.airline ? <Chip>{deal.airline}</Chip> : null}
        </div>
        <div className="mt-4">
          <PriceTag
            price={dealPriceCents(deal)}
            oldPrice={deal.discountPct > 0 ? deal.price : null}
          />
        </div>
        <Link
          href={href}
          className="mt-4 inline-flex items-center justify-center gap-1 rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-gold-dark active:translate-y-px"
        >
          Get this fare
          <ArrowRight
            className="size-4 transition-transform duration-fast group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      </div>
    </div>
  );
}
