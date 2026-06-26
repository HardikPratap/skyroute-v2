import { prisma } from "@/lib/prisma";
import { clampPct, DEFAULT_DISCOUNT_PCT } from "@/lib/deals-seed";

// Admin-editable app config. The search discount is the markdown applied to
// every live-searched fare (e.g. 25 -> a $100 fare shows struck $100 -> $75).

const SEARCH_DISCOUNT_KEY = "searchDiscountPct";

// Cache the value in-memory so /api/fare doesn't hit the DB on every request and
// a cold connection can't time out the read. Admin changes take effect within
// the TTL (or immediately after a restart).
const CACHE_TTL = 60_000;
let cache: { value: number; at: number } | null = null;

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  p.catch(() => {}); // a late rejection after timeout must not go unhandled
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("settings timeout")), ms);
    p.then(
      (v) => {
        clearTimeout(t);
        resolve(v);
      },
      (e) => {
        clearTimeout(t);
        reject(e);
      }
    );
  });
}

export async function getSearchDiscountPct(): Promise<number> {
  if (cache && Date.now() - cache.at < CACHE_TTL) return cache.value;
  try {
    const row = await withTimeout(
      prisma.setting.findUnique({ where: { key: SEARCH_DISCOUNT_KEY } }),
      4000
    );
    const value = row ? clampPct(Number(row.value)) : clampPct(DEFAULT_DISCOUNT_PCT);
    cache = { value, at: Date.now() };
    return value;
  } catch {
    // DB slow/unavailable — reuse the last known value, else the default
    return cache?.value ?? clampPct(DEFAULT_DISCOUNT_PCT);
  }
}

export async function setSearchDiscountPct(pct: number): Promise<void> {
  const value = clampPct(pct);
  await prisma.setting.upsert({
    where: { key: SEARCH_DISCOUNT_KEY },
    update: { value: String(value) },
    create: { key: SEARCH_DISCOUNT_KEY, value: String(value) },
  });
  cache = { value, at: Date.now() }; // reflect immediately in this instance
}
