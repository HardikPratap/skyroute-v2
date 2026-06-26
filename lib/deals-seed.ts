import type { Deal } from "@prisma/client";

export type DealView = {
  id: string;
  fromCity: string;
  toCity: string;
  fromCode: string;
  toCode: string;
  cabin: number;
  price: number; // cents — reference fare (shown struck-through)
  discountPct: number; // admin-set markdown
  durationMin: number | null;
  stops: number;
  airline: string | null;
};

export function clampPct(p: number): number {
  if (!Number.isFinite(p)) return 0;
  return Math.max(0, Math.min(90, Math.round(p)));
}

/** Default markdown applied to ad-hoc routes priced live (no admin discount). */
export const DEFAULT_DISCOUNT_PCT = 50;

/** Advertised deal price (cents) after the admin discount. */
export function dealPriceCents(d: { price: number; discountPct: number }): number {
  return Math.round((d.price * (100 - clampPct(d.discountPct))) / 100);
}

export function toDealView(d: Deal): DealView {
  return {
    id: d.id,
    fromCity: d.fromCity,
    toCity: d.toCity,
    fromCode: d.fromCode,
    toCode: d.toCode,
    cabin: d.cabin,
    price: d.price,
    discountPct: d.discountPct,
    durationMin: d.durationMin,
    stops: d.stops,
    airline: d.airline,
  };
}

// Fallback shown on /offers before the DB is seeded / SerpApi has run. price is
// the reference fare (struck-through); discountPct is the advertised markdown.
// US-domestic economy routes; the advertised price ≈ price * (1 - discountPct).
export const SEED_DEALS: DealView[] = [
  { id: "seed-jfk-mia", fromCity: "New York", toCity: "Miami", fromCode: "JFK", toCode: "MIA", cabin: 1, price: 20700, discountPct: 40, durationMin: 190, stops: 0, airline: "American Airlines" },
  { id: "seed-jfk-dfw", fromCity: "New York", toCity: "Dallas", fromCode: "JFK", toCode: "DFW", cabin: 1, price: 28700, discountPct: 40, durationMin: 250, stops: 0, airline: "American Airlines" },
  { id: "seed-lax-jfk", fromCity: "Los Angeles", toCity: "New York", fromCode: "LAX", toCode: "JFK", cabin: 1, price: 37200, discountPct: 22, durationMin: 330, stops: 0, airline: "JetBlue" },
  { id: "seed-mia-atl", fromCity: "Miami", toCity: "Atlanta", fromCode: "MIA", toCode: "ATL", cabin: 1, price: 17700, discountPct: 46, durationMin: 125, stops: 0, airline: "Delta" },
  { id: "seed-phl-dfw", fromCity: "Philadelphia", toCity: "Dallas", fromCode: "PHL", toCode: "DFW", cabin: 1, price: 39500, discountPct: 40, durationMin: 230, stops: 0, airline: "American Airlines" },
  { id: "seed-anc-jfk", fromCity: "Anchorage", toCity: "New York", fromCode: "ANC", toCode: "JFK", cabin: 1, price: 62300, discountPct: 30, durationMin: 445, stops: 1, airline: "Alaska Airlines" },
  { id: "seed-den-ilg", fromCity: "Denver", toCity: "Wilmington", fromCode: "DEN", toCode: "ILG", cabin: 1, price: 34900, discountPct: 30, durationMin: 235, stops: 1, airline: "Frontier" },
  { id: "seed-lax-mia", fromCity: "Los Angeles", toCity: "Miami", fromCode: "LAX", toCode: "MIA", cabin: 1, price: 38700, discountPct: 30, durationMin: 290, stops: 0, airline: "American Airlines" },
  { id: "seed-mci-koa", fromCity: "Kansas City", toCity: "Kona", fromCode: "MCI", toCode: "KOA", cabin: 1, price: 66000, discountPct: 30, durationMin: 600, stops: 1, airline: "United Airlines" },
];
