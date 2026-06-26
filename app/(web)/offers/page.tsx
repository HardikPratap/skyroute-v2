import Link from "next/link";
import { DealCard } from "@/components/flight/DealCard";
import { getDeals } from "@/lib/deals";

export const metadata = {
  title: "Economy & Business Class Offers — Travel Solution",
  alternates: { canonical: "/offers" },
};
export const runtime = "nodejs";
export const revalidate = 600; // ISR — refresh from DB every 10 min

export default async function OffersPage() {
  const deals = await getDeals();

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="font-serif text-3xl font-bold">Premium-cabin offers</h1>
        <p className="mt-2 text-muted-ink">
          Hand-picked economy &amp; business class fares. Prices are indicative and
          confirmed by phone.
        </p>

        {deals.length === 0 ? (
          <div className="mt-10 rounded-lg border border-black/10 bg-white p-10 text-center">
            <p className="font-serif text-xl font-bold">
              Fresh fares are loading
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-ink">
              We don&apos;t have published offers up right now — tell us your
              route and a travel expert will call you back with today&apos;s
              unpublished fares.
            </p>
            <Link
              href="/contacts"
              className="mt-6 inline-block rounded-md bg-gold px-5 py-2.5 font-semibold text-ink hover:bg-gold-dark"
            >
              Get a free quote
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {deals.map((d) => (
                <DealCard key={d.id} deal={d} />
              ))}
            </div>
            <p className="mt-6 text-xs text-muted-ink">
              Struck-through prices are recent reference fares; actual savings
              depend on live availability and are confirmed by phone. Prices are
              per person, one-way, and subject to change.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
