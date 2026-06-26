import { PrismaClient } from "@prisma/client";
import { SEED_DEALS } from "../lib/deals-seed";

const prisma = new PrismaClient();

async function main() {
  // advertised sample date ~30 days out (cron rolls it forward later)
  const sampleDate = new Date(Date.now() + 30 * 86_400_000);

  // Drop any deal that's no longer in the seed set (e.g. the old business
  // routes) so the live list matches exactly. New-set rows keep their
  // cron-refreshed price via the upsert below.
  const keep = new Set(
    SEED_DEALS.map((d) => `${d.fromCode}-${d.toCode}-${d.cabin}`)
  );
  const existing = await prisma.deal.findMany({
    select: { id: true, fromCode: true, toCode: true, cabin: true },
  });
  const stale = existing
    .filter((d) => !keep.has(`${d.fromCode}-${d.toCode}-${d.cabin}`))
    .map((d) => d.id);
  if (stale.length) {
    await prisma.deal.deleteMany({ where: { id: { in: stale } } });
    console.log(`Removed ${stale.length} stale deal(s).`);
  }

  for (const d of SEED_DEALS) {
    await prisma.deal.upsert({
      where: {
        fromCode_toCode_cabin: {
          fromCode: d.fromCode,
          toCode: d.toCode,
          cabin: d.cabin,
        },
      },
      // keep an existing (cron-refreshed) price; only ensure the discount + meta
      update: { discountPct: d.discountPct },
      create: {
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
        sampleDate,
        active: true,
      },
    });
  }

  const count = await prisma.deal.count();
  console.log(`Seeded deals. Total deals in DB: ${count}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
