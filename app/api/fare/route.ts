import { fetchDeal } from "@/lib/serpapi";
import { rateLimit } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/lead-intake";
import { getSearchDiscountPct } from "@/lib/settings";

export const runtime = "nodejs";

// Live, indicative fare for an arbitrary searched route. Public, so it's guarded
// hard against burning the SerpApi quota:
//  - 30-min in-memory cache per route+date+cabin (repeat/refresh = free),
//  - per-IP rate limit,
//  - a per-instance daily call budget (FARE_DAILY_BUDGET, default 150).
// Failures (incl. "no usable price") are cached too, so a dud route isn't retried.

// Cache the RAW reference fare only; the discount is applied at response time so
// an admin discount change takes effect immediately, even on a cached fare.
type RawFare = {
  available: boolean;
  referenceCents?: number;
  airline?: string | null;
  airlineLogo?: string | null;
  durationMin?: number | null;
  stops?: number;
};

const CACHE = new Map<string, { at: number; data: RawFare }>();
const CACHE_TTL = 30 * 60_000;
const DAILY_BUDGET = Number(process.env.FARE_DAILY_BUDGET) || 150;
let budgetDay = "";
let budgetUsed = 0;

// SerpApi/Google Flights wants a real airport, not an IATA metro code. Map the
// common metros to a primary airport so e.g. MIA->CHI prices as MIA->ORD.
const METRO: Record<string, string> = {
  CHI: "ORD",
  NYC: "JFK",
  WAS: "IAD",
  DTT: "DTW",
  LON: "LHR",
  PAR: "CDG",
  MIL: "MXP",
  ROM: "FCO",
  MOW: "SVO",
  STO: "ARN",
  TYO: "HND",
  OSA: "KIX",
  SEL: "ICN",
  BJS: "PEK",
  SAO: "GRU",
  RIO: "GIG",
  BUE: "EZE",
  YTO: "YYZ",
  YMQ: "YUL",
};

function futureIso(date: string | null): string {
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const valid = date && /^\d{4}-\d{2}-\d{2}$/.test(date);
  const d = valid ? new Date(`${date}T00:00:00Z`) : null;
  const base =
    d && d.getTime() > today.getTime()
      ? d
      : new Date(today.getTime() + 30 * 86_400_000);
  return base.toISOString().slice(0, 10);
}

async function respond(base: RawFare): Promise<Response> {
  if (!base.available || base.referenceCents == null) {
    return Response.json({ available: false });
  }
  const discountPct = await getSearchDiscountPct();
  return Response.json({
    available: true,
    referenceCents: base.referenceCents,
    priceCents: Math.round((base.referenceCents * (100 - discountPct)) / 100),
    discountPct,
    airline: base.airline ?? null,
    airlineLogo: base.airlineLogo ?? null,
    durationMin: base.durationMin ?? null,
    stops: base.stops ?? 0,
  });
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const from = (url.searchParams.get("from") ?? "").toUpperCase().slice(0, 4);
  const to = (url.searchParams.get("to") ?? "").toUpperCase().slice(0, 4);
  const cabinRaw = Number(url.searchParams.get("cabin"));
  const cabin = [1, 2, 3, 4].includes(cabinRaw) ? cabinRaw : 1;
  const date = url.searchParams.get("date");

  if (!/^[A-Z]{3,4}$/.test(from) || !/^[A-Z]{3,4}$/.test(to) || from === to) {
    return Response.json({ available: false }, { status: 400 });
  }

  const ip = getClientIp(req);
  const limit = rateLimit(`fare:${ip ?? "unknown"}`, 10, 60_000);
  if (!limit.ok) {
    return Response.json(
      { available: false },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  const qFrom = METRO[from] ?? from;
  const qTo = METRO[to] ?? to;
  const iso = futureIso(date);
  const key = `${qFrom}-${qTo}-${cabin}-${iso}`;
  const cached = CACHE.get(key);
  if (cached && Date.now() - cached.at < CACHE_TTL) {
    return respond(cached.data);
  }

  // per-instance daily budget — beyond it, degrade to "confirmed by phone"
  const today = new Date().toISOString().slice(0, 10);
  if (budgetDay !== today) {
    budgetDay = today;
    budgetUsed = 0;
  }
  if (budgetUsed >= DAILY_BUDGET) {
    return Response.json({ available: false });
  }
  budgetUsed += 1;

  const f = await fetchDeal(qFrom, qTo, iso, cabin);
  const base: RawFare = f
    ? {
        available: true,
        referenceCents: f.price,
        airline: f.airline,
        airlineLogo: f.airlineLogo,
        durationMin: f.durationMin,
        stops: f.stops,
      }
    : { available: false };
  CACHE.set(key, { at: Date.now(), data: base });
  return respond(base);
}
