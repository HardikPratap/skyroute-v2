import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, LegalSection } from "@/components/legal/LegalLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service — Travel Solution",
  description: "The terms governing your use of the Travel Solution website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service">
      <p>
        These Terms govern your use of the {site.name} website. By using the
        site you agree to them.
      </p>

      <LegalSection heading="Our service">
        <p>
          {site.name} is an independent travel agency. We help you find
          discounted economy and first class airfare and complete bookings by
          phone with a travel expert. We are not an airline.
        </p>
      </LegalSection>

      <LegalSection heading="Indicative pricing">
        <p>
          Any fares shown on the site are indicative and subject to
          availability. Your final price is confirmed by your travel expert at
          the time of booking. Submitting a request does not create a booking or
          a binding price.
        </p>
      </LegalSection>

      <LegalSection heading="Third-party airlines & suppliers">
        <p>
          Flights are operated by third-party airlines subject to their own fare
          rules, terms, and conditions. We are not responsible for the acts or
          omissions of airlines or other suppliers, including schedule changes,
          delays, or cancellations.
        </p>
      </LegalSection>

      <LegalSection heading="Acceptable use">
        <p>
          You agree not to misuse the site, including submitting false
          information, automated scraping, or attempting to disrupt the service.
        </p>
      </LegalSection>

      <LegalSection heading="Intellectual property">
        <p>
          The site&apos;s content and branding are owned by {site.name} or its
          licensors and may not be used without permission.
        </p>
      </LegalSection>

      <LegalSection heading="Disclaimers & liability">
        <p>
          The site is provided &quot;as is&quot; without warranties of any kind.
          To the fullest extent permitted by law, {site.name} is not liable for
          indirect or consequential damages arising from your use of the site.
        </p>
      </LegalSection>

      <LegalSection heading="Changes">
        <p>
          We may update these Terms from time to time. Continued use of the site
          means you accept the updated Terms.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          Questions? Use our{" "}
          <Link href="/contacts" className="underline hover:text-gold">
            contact form
          </Link>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
