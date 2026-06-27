import { MessageCircle } from "lucide-react";
import { SearchWidget } from "@/components/flight/SearchWidget";
import { AirlineLogos } from "./AirlineLogos";
import { HeroVideo } from "./HeroVideo";
import { ContactLink } from "@/components/lead/ContactLink";
import { HowItWorksButton } from "@/components/lead/HowItWorksButton";

// Tiny staggered fade-up on mount. Reduced-motion zeroes the duration globally,
// so it just appears. Distances are tiny (slide-in-from-bottom-3) so it reads
// expensive, not bouncy.
const RISE = "animate-in fade-in slide-in-from-bottom-3 duration-slow";

export function Hero() {
  return (
    <section className="relative z-10 isolate bg-gradient-to-br from-dark via-[#12294e] to-dark text-cream">
      {/* Background video at public/hero.mp4. HeroVideo keeps it playing across
          autoplay blocks / tab switches; the gradient shows until it paints. */}
      <HeroVideo />
      {/* dark scrim keeps cream/gold text above WCAG AA over the video/gradient */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-dark/75 via-dark/55 to-dark/80"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:py-24">
        <h1
          className={`-mx-2 text-center font-sans text-[clamp(1.3rem,4.9vw,3.75rem)] font-bold tracking-tighter whitespace-nowrap sm:mx-0 ${RISE}`}
        >
          Fly Economy &amp; Business Class for Less
        </h1>
        <p
          className={`mx-auto mt-4 hidden max-w-2xl text-center text-base text-cream/85 sm:block sm:text-lg ${RISE} delay-100`}
        >
          Tell us your trip and a U.S.-based expert calls you back in minutes
          with unpublished fares.
        </p>

        <AirlineLogos className={`mt-8 ${RISE} delay-200`} />
        <div className={`mx-auto mt-8 max-w-5xl ${RISE} delay-300`}>
          <SearchWidget onDark />
        </div>
        <div
          className={`mt-6 flex flex-col items-center gap-3 ${RISE} delay-[400ms]`}
        >
          <HowItWorksButton />
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-cream/85">
            <span>Prefer to message us now?</span>
            <ContactLink className="inline-flex items-center gap-1.5 font-semibold text-cream underline-offset-4 hover:underline">
              <MessageCircle className="size-4" aria-hidden />
              Contact Us
            </ContactLink>
          </p>
        </div>
      </div>

      {/* feather the dark hero into the cream content below (no hard seam).
          -z-10 keeps it behind the content so a dropped calendar/autocomplete
          (z-40) renders above it instead of fading through it. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-20 bg-gradient-to-b from-transparent to-cream"
        aria-hidden
      />
    </section>
  );
}
