import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, LegalSection } from "@/components/legal/LegalLayout";
import { ConsentChoices } from "@/components/analytics/ConsentChoices";

export const metadata: Metadata = {
  title: "Your Privacy Choices — Travel Solution",
  description: "Manage analytics and advertising consent. Do Not Sell or Share. GPC honored.",
  alternates: { canonical: "/privacy-choices" },
};

export default function PrivacyChoicesPage() {
  return (
    <LegalLayout title="Your Privacy Choices">
      <p>
        Manage how this site uses cookies and whether your information is shared
        with advertising partners. Your choice takes effect immediately and is
        stored on this device.
      </p>

      <ConsentChoices />

      <LegalSection heading="Do Not Sell or Share">
        <p>
          Sharing your information with advertising partners (e.g. Google Ads,
          Meta) may be considered a &quot;sale&quot; or &quot;share&quot; under
          some privacy laws. Choosing &quot;Do not sell or share&quot; above
          disables those advertising technologies. We also honor the Global
          Privacy Control (GPC) browser signal automatically.
        </p>
      </LegalSection>

      <LegalSection heading="Other requests">
        <p>
          To access, correct, or delete your information, or to stop phone
          contact, use our{" "}
          <Link href="/contacts" className="underline hover:text-gold">
            contact form
          </Link>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
