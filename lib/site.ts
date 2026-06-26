// Single source of truth for brand, contact, and navigation.

const rawPhone = process.env.NEXT_PUBLIC_PHONE || "888-555-0100";
const phoneDigits = rawPhone.replace(/\D/g, "");
// E.164 — assume US (+1) when 10 digits
const phoneE164 = `+${phoneDigits.length === 10 ? "1" + phoneDigits : phoneDigits}`;

export const site = {
  name: "Travel Solution",
  tagline: "Fly Economy & Business Class for Less",
  yearsInBusiness: 10,
  phone: rawPhone,
  phoneE164,
  phoneTel: `tel:${phoneE164}`,
} as const;

export type NavItem = { label: string; href: string };

// Only honest, ownable claims. Do NOT add ARC / IATAN / ASTA / BBB-A+ or a
// Seller-of-Travel number until the operating entity actually holds it —
// displaying an unearned credential is deceptive advertising.
export const trustBadges: string[] = [
  "US-based travel experts",
  "Free, no-obligation quote",
  "No online booking fees",
  "Phone-exclusive fares",
];

// Trust figures shown on the search-results page. REPLACE with real,
// substantiable numbers before launch — fabricated stats (and unearned
// "accredited" badges above) are deceptive advertising.
export const searchStats: { value: string; label: string }[] = [
  { value: "100%", label: "Safe & Secure" },
  { value: "24/7", label: "Live Experts" },
  { value: "10+ yrs", label: "Trusted Service" },
];

export const legalLinks: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Your Privacy Choices", href: "/privacy-choices" },
];

// Only real, shipped pages — stub "coming soon" routes were removed from the
// footer so the trust funnel never links to a dead page.
export const footerColumns: { title: string; links: NavItem[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Offers", href: "/offers" },
      { label: "Contacts", href: "/contacts" },
    ],
  },
];
