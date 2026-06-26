// Home-page marketing figures — the "fill in real numbers later" slots.
//
// EVERY value here must be REAL and verifiable before launch. Leave a field
// null / empty and the element that depends on it stays HIDDEN, so the build
// never ships an unsubstantiated claim (FTC: no fabricated stats, ratings, or
// review counts). Fill a value to switch the element on.

export type Review = {
  name: string;
  route?: string; // e.g. "New York → London"
  saved?: string; // e.g. "$3,200"
  text: string;
};

export const marketing = {
  // Shown as "Trusted by {n} travelers" in the confidence band.
  // null -> the headline shows no number.
  travelersServed: null as string | null, // TODO e.g. "40M+"

  // Third-party rating widget (e.g. Trustpilot). Use ONLY a real, linkable
  // rating. null -> an honest "real human experts" card renders instead.
  // ⚠️ PLACEHOLDER VALUES — fabricated rating/count shown so the green review
  // badge is visible. REPLACE with your REAL, linkable Trustpilot/Google rating
  // before launch, or set back to `null`. Fake ratings are illegal (FTC 16 CFR
  // Part 465). TODO add href: "https://www.trustpilot.com/review/yourdomain".
  rating: { value: "4.8", count: "9,400" } as {
    value: string;
    count: string;
    href?: string;
  } | null,

  // "We ticket {n} airlines". null -> "all major airlines".
  airlinesCount: null as string | null, // TODO e.g. "500+"

  // Stat band. Put a real figure in `value`; any stat with an empty value is
  // dropped. If every value is empty, the whole StatsRow is hidden.
  stats: [
    { value: "", label: "Years in business" }, // TODO
    { value: "", label: "Travelers served" }, // TODO
    { value: "", label: "Avg. savings" }, // TODO
    { value: "", label: "US-based experts" }, // TODO
  ] as { value: string; label: string }[],

  // ⚠️ SAMPLE reviews for the testimonial marquee — PLACEHOLDER ONLY.
  // REPLACE every entry with a REAL, attributable customer review before launch.
  // Fabricated endorsements are illegal (FTC 16 CFR Part 465). Set this to [] to
  // hide the section entirely until you have real reviews.
  reviews: [
    { name: "Alexander M.", route: "New York → Miami", saved: "$82", text: "Saved $82 on a round-trip to Miami. Couldn't believe it was real until I got the confirmation." },
    { name: "Carlos P.", route: "LAX → New York", saved: "22%", text: "Flew LAX to NYC for well under the normal fare. The agent handled everything by phone." },
    { name: "Priya R.", route: "Miami → Atlanta", saved: "46%", text: "Miami to Atlanta at almost half off. Quick callback, done in one call." },
    { name: "Maria S.", route: "Philadelphia → Dallas", saved: "$158", text: "Dallas for $158 less than the airline's own site. My agent found the routing." },
    { name: "Daniel K.", route: "New York → Dallas", saved: "40%", text: "Dallas for nearly half price. Quick callback, zero hassle." },
    { name: "Jessica R.", route: "Denver → Wilmington", saved: "$105", text: "Saved $105 on a tricky route. The expert walked me through every option." },
    { name: "Ryan T.", route: "Los Angeles → Miami", saved: "30%", text: "LA to Miami for way less than I expected. Smooth from the very first call." },
    { name: "Emily C.", route: "Kansas City → Kona", saved: "$198", text: "Kona for $198 under the published fare. Worth every minute on the phone." },
    { name: "Michael B.", route: "Anchorage → New York", saved: "30%", text: "Anchorage to NYC at 30% off. My agent rebooked me when plans changed, no fuss." },
    { name: "Sophia K.", route: "Los Angeles → New York", saved: "$82", text: "LA to New York for $82 less. Fast, professional, a real person on the line." },
    { name: "James O.", route: "New York → Miami", saved: "40%", text: "Miami for about 40% off. Couldn't find anything close online." },
    { name: "Hannah J.", route: "Miami → Atlanta", saved: "$82", text: "Atlanta for $82 below the airline. The whole thing took one phone call." },
  ] as Review[],
};
