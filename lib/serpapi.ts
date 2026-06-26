// SerpApi Google Flights — guarded fetch for the cron refresh (PLAN §7).
// Graceful: returns null when SERPAPI_KEY is unset or the response is unusable,
// so the cron keeps the last-good price instead of writing garbage.

export type DealPriceUpdate = {
  price: number; // cents (USD)
  departAt: string | null; // local airport wall-clock, e.g. "2026-08-01 19:30"
  arriveAt: string | null;
  durationMin: number | null;
  stops: number;
  airline: string | null;
  airlineLogo: string | null;
};

type SerpSegment = {
  departure_airport?: { time?: string };
  arrival_airport?: { time?: string };
  airline?: string;
};
type SerpEntry = {
  flights?: SerpSegment[];
  layovers?: unknown[];
  total_duration?: number;
  airline_logo?: string;
  price?: number;
};
type SerpResponse = {
  best_flights?: SerpEntry[];
  other_flights?: SerpEntry[];
};

/**
 * @param date YYYY-MM-DD (must be in the future)
 * @param cabin 1 economy · 2 premium · 3 business · 4 first
 */
export async function fetchDeal(
  from: string,
  to: string,
  date: string,
  cabin: number
): Promise<DealPriceUpdate | null> {
  const key = process.env.SERPAPI_KEY;
  if (!key) return null; // dormant until configured

  const q = new URLSearchParams({
    engine: "google_flights",
    departure_id: from,
    arrival_id: to,
    outbound_date: date,
    type: "2", // one-way
    travel_class: String(cabin),
    currency: "USD",
    hl: "en",
    api_key: key,
  });

  let data: SerpResponse;
  try {
    const res = await fetch(`https://serpapi.com/search.json?${q.toString()}`);
    if (!res.ok) return null;
    data = (await res.json()) as SerpResponse;
  } catch {
    return null;
  }

  const entry = data.best_flights?.[0] ?? data.other_flights?.[0];
  if (!entry) return null;

  // Price comes from the SAME entry whose airline/duration/times we render, so the
  // displayed price always matches the displayed itinerary. (price_insights is
  // round-trip-only and our query is one-way, so it would never apply here.)
  const dollars =
    Number.isInteger(entry.price) && (entry.price as number) > 0
      ? (entry.price as number)
      : null;
  if (dollars === null) return null; // keep last-good ($0 / missing -> skip)

  const segs = entry.flights ?? [];
  const first = segs[0];
  const last = segs[segs.length - 1];

  return {
    price: dollars * 100,
    departAt: first?.departure_airport?.time ?? null,
    arriveAt: last?.arrival_airport?.time ?? null,
    durationMin: Number.isInteger(entry.total_duration)
      ? (entry.total_duration as number)
      : null,
    stops: Array.isArray(entry.layovers) ? entry.layovers.length : 0,
    airline: first?.airline ?? null,
    airlineLogo: entry.airline_logo ?? null,
  };
}
