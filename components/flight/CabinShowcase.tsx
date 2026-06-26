import { CABIN_IMAGES } from "@/lib/images";

/**
 * Small premium-cabin thumbnail strip — four tiles in a row (two on mobile).
 * CSS background with a gradient fallback, so a blocked URL degrades cleanly.
 */
export function CabinShowcase() {
  return (
    <div className="mt-5 grid grid-cols-4 gap-2">
      {CABIN_IMAGES.map((src, i) => (
        <div
          key={i}
          className="group aspect-[4/3] overflow-hidden rounded-lg ring-1 ring-black/10"
        >
          <div
            style={{ backgroundImage: `url(${src})` }}
            className="size-full bg-dark bg-gradient-to-br from-dark via-[#12294e] to-dark bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
            aria-hidden
          />
        </div>
      ))}
    </div>
  );
}
