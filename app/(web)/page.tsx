import { Hero } from "@/components/sections/Hero";
import { RecommendedFares } from "@/components/sections/RecommendedFares";
import { TrustConfidence } from "@/components/sections/TrustConfidence";
import { WhyBookWithUs } from "@/components/sections/WhyBookWithUs";
import { StatsRow } from "@/components/sections/StatsRow";
import { Testimonials } from "@/components/sections/Testimonials";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = { alternates: { canonical: "/" } };
export const runtime = "nodejs";
export const revalidate = 600; // ISR — refresh recommended fares from DB

export default function Home() {
  return (
    <>
      <Hero />
      <Reveal>
        <RecommendedFares />
      </Reveal>
      <Reveal>
        <TrustConfidence />
      </Reveal>
      <Reveal>
        <WhyBookWithUs />
      </Reveal>
      <StatsRow />
      <Reveal>
        <Testimonials />
      </Reveal>
      <Reveal>
        <FaqAccordion />
      </Reveal>
    </>
  );
}
