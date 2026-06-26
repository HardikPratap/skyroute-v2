import { timingSafeEqual } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { fetchDeal } from "@/lib/serpapi";

export const runtime = "nodejs";
// ~8 sequential SerpApi calls can exceed Vercel's default 10s limit — give the
// cron room (hobby allows up to 60s).
export const maxDuration = 60;

// Vercel Cron sends `Authorization: Bearer <CRON_SECRET>` when CRON_SECRET is set.
// This route performs writes on GET (Vercel Cron is GET-only) — intentional.

function authorized(req: Request, secret: string): boolean {
  const got = Buffer.from(req.headers.get("authorization") ?? "");
  const want = Buffer.from(`Bearer ${secret}`);
  return got.length === want.length && timingSafeEqual(got, want);
}

function rollForwardIso(d: Date): string {
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const base =
    d.getTime() < today.getTime()
      ? new Date(today.getTime() + 30 * 86_400_000) // push ~30 days out if past
      : d;
  return base.toISOString().slice(0, 10);
}

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || !authorized(req, secret)) {
    return new Response("unauthorized", { status: 401 });
  }

  let deals;
  try {
    deals = await prisma.deal.findMany({ where: { active: true } });
  } catch {
    return Response.json({ error: "db_unavailable" }, { status: 503 });
  }

  // Free SerpApi tier is ~250 searches/mo => ~8 deals at 1x/day. Surface (don't
  // silently truncate) when the active-deal count puts the quota at risk.
  const budget = Number(process.env.CRON_MAX_DEALS) || 8;
  const quotaWarning = deals.length > budget;
  if (quotaWarning) {
    console.warn(
      `[cron] ${deals.length} active deals exceed the daily SerpApi budget of ${budget} — quota at risk`
    );
  }

  let updated = 0;
  let kept = 0;
  for (const d of deals) {
    const sampleIso = rollForwardIso(d.sampleDate);
    const f = await fetchDeal(d.fromCode, d.toCode, sampleIso, d.cabin);
    if (!f) {
      kept += 1; // no usable price -> keep last-good
      continue;
    }
    try {
      await prisma.deal.update({
        where: { id: d.id },
        data: {
          price: f.price,
          stops: f.stops,
          // keep last-good on any field SerpApi didn't return this run
          departAt: f.departAt ?? d.departAt,
          arriveAt: f.arriveAt ?? d.arriveAt,
          durationMin: f.durationMin ?? d.durationMin,
          airline: f.airline ?? d.airline,
          airlineLogo: f.airlineLogo ?? d.airlineLogo,
          sampleDate: new Date(`${sampleIso}T00:00:00Z`),
        },
      });
      updated += 1;
    } catch {
      kept += 1;
    }
  }

  return Response.json({
    ok: true,
    total: deals.length,
    updated,
    kept,
    budget,
    quotaWarning,
  });
}
