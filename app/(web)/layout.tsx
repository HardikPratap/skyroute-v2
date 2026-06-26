import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { CallbackProvider } from "@/components/lead/callback-context";
import { FloatingCallButton } from "@/components/lead/FloatingCallButton";
import { AttributionCapture } from "@/components/lead/AttributionCapture";
import { Analytics } from "@/components/analytics/Analytics";

export default function WebLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Analytics />
      <AttributionCapture />
      <CallbackProvider>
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
      </CallbackProvider>
    </>
  );
}
