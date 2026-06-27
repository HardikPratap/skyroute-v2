import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { ContactProvider } from "@/components/lead/contact-context";
import { FloatingCallButton } from "@/components/lead/FloatingCallButton";
import { AttributionCapture } from "@/components/lead/AttributionCapture";
import { Analytics } from "@/components/analytics/Analytics";
import { getContactLink } from "@/lib/settings";

export default async function WebLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const contactUrl = await getContactLink();
  return (
    <>
      <Analytics />
      <AttributionCapture />
      <ContactProvider url={contactUrl}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-dark focus:px-4 focus:py-2 focus:font-semibold focus:text-cream"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex flex-1 flex-col">
          {children}
        </main>
        <Footer />
        <FloatingCallButton />
        <CookieBanner />
      </ContactProvider>
    </>
  );
}
