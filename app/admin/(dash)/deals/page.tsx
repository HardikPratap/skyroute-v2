import { prisma } from "@/lib/prisma";
import { DbNotice } from "@/components/admin/DbNotice";
import { Button } from "@/components/ui/button";
import { formatMoney, cabinLabel } from "@/lib/format";
import { dealPriceCents } from "@/lib/deals-seed";
import { updateDealAction, setGlobalDiscountAction } from "@/lib/admin-actions";
import { getSearchDiscountPct } from "@/lib/settings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function getDeals() {
  try {
    return {
      deals: await prisma.deal.findMany({
        orderBy: [{ featured: "desc" }, { fromCode: "asc" }],
      }),
    };
  } catch {
    return { deals: null };
  }
}

export default async function AdminDealsPage() {
  const { deals } = await getDeals();
  if (deals === null) return <DbNotice />;
  const searchDiscount = await getSearchDiscountPct();

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold">Deals</h1>
      <p className="mt-1 text-sm text-muted-ink">
        Reference fares are refreshed daily by the SerpApi cron. Set the markdown
        customers see — the deal price is the reference minus your discount.
      </p>

      {deals.length === 0 ? (
        <p className="mt-8 text-sm text-muted-ink">
          No deals yet. Run <code className="rounded bg-black/5 px-1">npm run db:seed</code>{" "}
          to load the starter routes.
        </p>
      ) : (
        <>
          {/* bulk: one discount applied to every deal at once */}
          <form
            action={setGlobalDiscountAction}
            className="mt-6 flex flex-wrap items-center gap-3 rounded-lg border border-gold/40 bg-cream/60 p-4"
          >
            <div className="mr-auto">
              <p className="text-sm font-semibold">Global discount</p>
              <p className="text-xs text-muted-ink">
                Applied to all {deals.length} deals AND every searched flight —
                e.g. 25% turns a $100 fare into $75. Currently {searchDiscount}%
                on searches.
              </p>
            </div>
            <label className="flex items-center gap-1 text-sm">
              Discount
              <input
                type="number"
                name="discountPct"
                defaultValue={searchDiscount}
                min={0}
                max={90}
                required
                className="w-16 rounded-md border border-input px-2 py-1"
              />
              %
            </label>
            <Button type="submit" size="sm">
              Apply to all
            </Button>
          </form>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {deals.map((d) => (
            <form
              key={d.id}
              action={updateDealAction}
              className="rounded-lg border border-black/10 bg-white p-4"
            >
              <input type="hidden" name="id" value={d.id} />
              <p className="font-semibold">
                {d.fromCity} → {d.toCity}{" "}
                <span className="text-xs font-normal text-muted-ink">
                  {d.fromCode}–{d.toCode} · {cabinLabel(d.cabin)}
                </span>
              </p>
              <p className="mt-1 text-sm text-muted-ink">
                Reference{" "}
                <span className="line-through">{formatMoney(d.price)}</span> · Deal{" "}
                <strong className="text-ink">
                  {formatMoney(dealPriceCents(d))}
                </strong>
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                <label className="flex items-center gap-1">
                  Discount
                  <input
                    type="number"
                    name="discountPct"
                    defaultValue={d.discountPct}
                    min={0}
                    max={90}
                    className="w-16 rounded-md border border-input px-2 py-1"
                  />
                  %
                </label>
                <label className="flex items-center gap-1">
                  <input type="checkbox" name="active" defaultChecked={d.active} />
                  Active
                </label>
                <label className="flex items-center gap-1">
                  <input
                    type="checkbox"
                    name="featured"
                    defaultChecked={d.featured}
                  />
                  Featured
                </label>
                <Button type="submit" size="sm">
                  Save
                </Button>
              </div>
            </form>
          ))}
          </div>
        </>
      )}
    </div>
  );
}
