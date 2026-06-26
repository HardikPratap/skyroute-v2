import Link from "next/link";
import type { Metadata } from "next";
import { LegalLayout, LegalSection } from "@/components/legal/LegalLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy — Travel Solution",
  description: "How Travel Solution collects, uses, shares, and protects your information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy">
      <p>
        This Privacy Policy explains how {site.name} (&quot;we&quot;) collects,
        uses, and shares information when you use this website and request a
        flight quote or call-back.
      </p>

      <LegalSection heading="Information we collect">
        <p>
          When you submit a quote or call-back request we collect the
          information you provide — your name (optional), phone number, email
          (optional), and travel details (route, dates, cabin, passengers). To
          document your consent to be contacted we also record the consent text
          shown to you, a timestamp, your IP address, your browser user-agent,
          and the page URL. We collect advertising attribution parameters (such
          as UTM tags, gclid, and fbclid) and your referring page, and we use
          cookies for consent, analytics, and advertising.
        </p>
      </LegalSection>

      <LegalSection heading="How we use it">
        <p>
          We use your information to contact you by phone about economy &amp;
          first class fares, to operate and secure the site (including fraud and abuse
          prevention and rate limiting), and — only with your consent — for
          analytics and advertising measurement.
        </p>
      </LegalSection>

      <LegalSection heading="Who we share it with">
        <p>
          We use service providers that process information on our behalf: Neon
          (database hosting) and Vercel (application hosting); if enabled, lead
          alerts may be sent to our team via Slack. With your advertising consent
          we also use Google (Analytics and Ads) and Meta (Pixel). Our flight-data
          provider receives only route and date information — never your personal
          details. We do not sell your personal information for money; however,
          sharing data with advertising partners such as Google and Meta may be
          considered a &quot;sale&quot; or &quot;share&quot; under some laws —
          you can opt out on Your Privacy Choices.
        </p>
      </LegalSection>

      <LegalSection heading="Cookies & consent">
        <p>
          Analytics and advertising technologies load only after you opt in via
          our cookie banner. You can change your choice at any time on{" "}
          <Link href="/privacy-choices" className="underline hover:text-gold">
            Your Privacy Choices
          </Link>
          , and we honor the Global Privacy Control (GPC) browser signal as an
          opt-out of the sale or sharing of your information.
        </p>
      </LegalSection>

      <LegalSection heading="Your rights (CCPA/CPRA)">
        <p>
          Depending on where you live, you may have the right to know, access,
          correct, or delete your personal information, and to opt out of its
          sale or sharing, without discrimination. To exercise these rights, or
          to stop calls, use our{" "}
          <Link href="/contacts" className="underline hover:text-gold">
            contact form
          </Link>{" "}
          or{" "}
          <Link href="/privacy-choices" className="underline hover:text-gold">
            Your Privacy Choices
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection heading="Phone contact">
        <p>
          By submitting your number you consent to be contacted by phone,
          including by autodialer; consent is not a condition of any purchase.
          You can revoke consent at any time by telling our agent to stop
          calling or by contacting us.
        </p>
      </LegalSection>

      <LegalSection heading="Retention">
        <p>
          We keep lead and consent records for as long as needed to provide our
          service and to comply with legal obligations, then delete or
          de-identify them. Consent records may be retained for the applicable
          limitations period as evidence.
        </p>
      </LegalSection>

      <LegalSection heading="Children">
        <p>This site is not directed to children under 16.</p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          Questions or requests — including to access, correct, or delete your
          information, or to stop calls — use our{" "}
          <Link href="/contacts" className="underline hover:text-gold">
            contact form
          </Link>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
