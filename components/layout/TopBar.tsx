import Link from "next/link";
import { site } from "@/lib/site";
import { TrustBadgeBar } from "./TrustBadgeBar";
import { HeaderCall } from "./HeaderCall";

export function TopBar() {
  return (
    <div className="sticky top-0 z-30 border-b border-black/5 bg-cream">
      {/* items-stretch + no right padding so the green call block can run the
          full header height, flush to the right edge (SkyLux-style) */}
      <div className="mx-auto flex h-14 max-w-7xl items-stretch justify-between gap-4 pl-4">
        <Link
          href="/"
          className="flex shrink-0 items-baseline gap-2 self-center whitespace-nowrap py-2.5"
          aria-label={site.name}
        >
          <span className="font-serif text-lg font-bold tracking-tight text-ink sm:text-xl">
            {site.name}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-gold">
            | {site.yearsInBusiness}+ Years
          </span>
        </Link>

        <TrustBadgeBar className="hidden self-center lg:flex" />

        <HeaderCall />
      </div>
    </div>
  );
}
