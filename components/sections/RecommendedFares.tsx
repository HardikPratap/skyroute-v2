import Link from "next/link";
import { getDeals } from "@/lib/deals";
import { cabinLabel, formatMoney } from "@/lib/format";
import { dealPriceCents, type DealView } from "@/lib/deals-seed";
import { destinationImage } from "@/lib/images";

function hueFor(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % 360;
}

function FareCard({ deal }: { deal: DealView }) {
  const low = dealPriceCents(deal);
  const high = deal.price;
  const hasRange = high > low;
  const href = `/search?from=${deal.fromCode}&to=${deal.toCode}&cabin=${deal.cabin}&trip=round`;

  return (
    <Link
      href={href}
      aria-label={`${deal.toCity} ${cabinLabel(deal.cabin)} fare from ${formatMoney(low)} — see details`}
      className="group flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white transition duration-base hover:-translate-y-0.5 hover:border-gold/30 hover:shadow-md"
    >
      <div
        className="h-40 bg-cover bg-center transition-transform duration-base ease-standard group-hover:scale-105"
        style={{
          backgroundColor: `hsl(${hueFor(deal.toCode)} 38% 16%)`,
          backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.45), rgba(0,0,0,0.05))${
            destinationImage(deal.toCode)
              ? `, url(${destinationImage(deal.toCode)})`
              : ""
          }`,
        }}
        aria-hidden
      />
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs text-muted-ink">
          {cabinLabel(deal.cabin)} · indicative fare
        </p>

        {/* honest discount cue — our markdown off the reference fare, NOT a
            market-price rating */}
        {deal.discountPct > 0 ? (
          <>
            <div
              className="mt-2 h-1.5 overflow-hidden rounded-full bg-black/10"
              aria-hidden
            >
              <div
                className="h-full rounded-full bg-gold-dark"
                style={{ width: `${deal.discountPct}%` }}
              />
            </div>
            <p className="mt-1 text-[11px] font-semibold text-gold-dark">
              {deal.discountPct}% below our reference fare
            </p>
          </>
        ) : null}

        <div className="mt-3 flex items-end justify-between gap-2">
          <div>
            <p className="font-serif text-lg font-bold">{deal.toCity}</p>
            <p className="text-xs text-muted-ink">
              {deal.fromCode} – {deal.toCode}
            </p>
          </div>
          <div className="text-right">
            <p className="font-serif text-xl font-bold">{formatMoney(low)}</p>
            {hasRange ? (
              <p className="text-xs text-muted-ink line-through">
                {formatMoney(high)}
              </p>
            ) : null}
            <p className="text-xs text-muted-ink">from</p>
          </div>
        </div>
      </div>
    </Link>
  );
}

export async function RecommendedFares() {
  const deals = (await getDeals(9)).slice(0, 9);
  if (deals.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="font-serif text-3xl font-bold">
        Recommended Travel Fares
      </h2>
      <p className="mt-1 text-muted-ink">
        Hand-picked economy &amp; business class fares — confirmed by phone.
      </p>
      {/* horizontal scroll — swipe right for more, next card peeks at the edge */}
      <div className="mt-8 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:thin]">
        {deals.map((d) => (
          <div
            key={d.id}
            className="w-64 shrink-0 snap-start sm:w-72"
          >
            <FareCard deal={d} />
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-ink">
        Struck-through prices are recent reference fares; actual savings depend
        on live availability. Prices are indicative, per person, and confirmed
        by phone — subject to availability.
      </p>
    </section>
  );
}
