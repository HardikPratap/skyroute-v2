import { marketing, type Review } from "@/lib/marketing";
import { cn } from "@/lib/utils";

const COLS = 4;

function ReviewCard({ r, duplicate }: { r: Review; duplicate?: boolean }) {
  const meta = [r.route, r.saved ? `saved ${r.saved}` : null]
    .filter(Boolean)
    .join(" · ");
  return (
    <figure
      aria-hidden={duplicate || undefined}
      className="rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-6 transition hover:border-gold/25"
    >
      <div className="text-sm tracking-widest text-gold" aria-hidden>
        ★★★★★
      </div>
      <blockquote className="mt-2.5 text-sm leading-relaxed text-cream/75">
        “{r.text}”
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-2.5">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-dark text-sm font-extrabold text-dark">
          {r.name.charAt(0)}
        </span>
        <span className="leading-tight">
          <span className="block text-xs font-bold text-cream">{r.name}</span>
          {meta ? (
            <span className="block text-[11px] text-cream/40">{meta}</span>
          ) : null}
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const reviews = marketing.reviews;
  if (reviews.length === 0) return null;

  // round-robin into columns; cards are duplicated per column so the
  // translateY(-50%) marquee loops without a seam.
  const columns: Review[][] = Array.from({ length: COLS }, () => []);
  reviews.forEach((r, i) => columns[i % COLS].push(r));

  return (
    <section className="relative overflow-hidden bg-dark py-20 text-cream">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <h2 className="font-serif text-3xl font-bold">
          Don&rsquo;t take our word for it
        </h2>
        <p className="mt-2 text-cream/70">
          Real bookings. Real savings. Hear from our travelers.
        </p>
      </div>

      <div className="relative mx-auto mt-10 grid h-[600px] max-w-6xl grid-cols-2 gap-5 overflow-hidden px-4 lg:grid-cols-4">
        {/* top/bottom fades */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-dark to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-dark to-transparent" />

        {columns.map((col, i) =>
          col.length === 0 ? null : (
            <div
              key={i}
              className={cn("marquee-col overflow-hidden", i >= 2 && "hidden lg:block")}
            >
              <div
                className={cn(
                  "flex flex-col gap-5",
                  i % 2 === 0 ? "animate-marquee-up" : "animate-marquee-down"
                )}
              >
                {[...col, ...col].map((r, j) => (
                  <ReviewCard key={j} r={r} duplicate={j >= col.length} />
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}
