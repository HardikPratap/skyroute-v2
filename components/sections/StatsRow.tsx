import { marketing } from "@/lib/marketing";

export function StatsRow() {
  // Only render stats that have a real, filled-in value (see lib/marketing.ts).
  const stats = marketing.stats.filter((s) => s.value.trim() !== "");
  if (stats.length === 0) return null;

  return (
    <section className="border-y border-black/10 bg-white">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-4 py-8 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-serif text-3xl font-bold text-gold-dark">
              {s.value}
            </p>
            <p className="mt-1 text-xs text-muted-ink">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
