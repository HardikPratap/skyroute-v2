import { cn } from "@/lib/utils";

// Real carrier logos from Google's airline-logo CDN (transparent PNGs, the same
// source SerpApi returns for deals). Shown transparent on the navy hero.
const AIRLINES = [
  { code: "AA", name: "American Airlines" },
  { code: "B6", name: "JetBlue" },
  { code: "UA", name: "United Airlines" },
  { code: "WN", name: "Southwest" },
  { code: "NK", name: "Spirit" },
  { code: "QR", name: "Qatar Airways" },
];

export function AirlineLogos({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-md grid-cols-3 items-center justify-items-center gap-x-4 gap-y-5 sm:max-w-none sm:grid-cols-6 sm:gap-x-8",
        className
      )}
    >
      {AIRLINES.map((a) => (
        <span
          key={a.code}
          title={a.name}
          className="flex items-center justify-center gap-2"
        >
          {/* full color — these PNGs flatten to an unreadable blob if recolored */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://www.gstatic.com/flights/airline_logos/70px/${a.code}.png`}
            alt={a.name}
            width={28}
            height={28}
            loading="lazy"
            className="h-6 w-auto shrink-0 object-contain"
          />
          <span className="text-[10px] font-bold uppercase leading-tight tracking-wide text-gold">
            {a.name}
          </span>
        </span>
      ))}
    </div>
  );
}
