import { prisma } from "@/lib/prisma";
import { SEED_DEALS, toDealView, type DealView } from "@/lib/deals-seed";

/**
 * Active deals for the public site. Bounds the DB call with a 3s timeout so a
 * slow/unreachable Neon never hangs the build or an ISR regeneration:
 *  - DB reachable -> exactly what it returns (an empty active set yields []).
 *  - DB unavailable / timeout / not migrated -> the seed deals.
 */
export async function getDeals(limit = 24): Promise<DealView[]> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const query = prisma.deal.findMany({
      where: { active: true },
      orderBy: [{ featured: "desc" }, { price: "asc" }],
      take: limit,
    });
    // if the timeout wins the race, swallow the query's later rejection so a
    // slow/unreachable Neon doesn't log an UnhandledPromiseRejection.
    query.catch(() => {});
    const rows = await Promise.race([
      query,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("deal query timeout")), 3000);
      }),
    ]);
    return rows.map(toDealView);
  } catch {
    return SEED_DEALS.slice(0, limit);
  } finally {
    clearTimeout(timer);
  }
}
