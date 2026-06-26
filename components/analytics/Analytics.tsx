"use client";

import Script from "next/script";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { getConsent, gpcEnabled, CONSENT_EVENT } from "@/lib/consent";

// Sanitize operator-set IDs before they enter an inline <Script> (defense in depth
// against a malformed/typo'd env breaking out of the JS string literal).
const clean = (v?: string) => (v || "").replace(/[^A-Za-z0-9_-]/g, "");

const GA = clean(process.env.NEXT_PUBLIC_GA_ID);
const META = clean(process.env.NEXT_PUBLIC_META_PIXEL_ID);
const ADS = clean(process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID);

function subscribe(cb: () => void) {
  window.addEventListener(CONSENT_EVENT, cb);
  return () => window.removeEventListener(CONSENT_EVENT, cb);
}
function snapshot(): string {
  const c = getConsent();
  if (!c) return "none";
  return `${c.analytics ? "a" : ""}${c.ads ? "d" : ""}` || "deny";
}
function serverSnapshot(): string {
  return "none";
}

/**
 * Default-deny: NOTHING loads until the user opts in. Analytics -> GA4.
 * Ads -> Meta Pixel + Google Ads. GPC forces ads off.
 */
export function Analytics() {
  const state = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const analytics = state.includes("a");
  const ads = state.includes("d") && !gpcEnabled();
  // load gtag.js only with an id we will actually config — never the Ads id under
  // analytics-only consent
  const gtagId = analytics && GA ? GA : ads && ADS ? ADS : "";

  // GA4/Meta only fire page_view on injection; re-fire on SPA navigations.
  const pathname = usePathname();
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (analytics && GA && window.gtag) {
      window.gtag("event", "page_view", { page_path: pathname });
    }
    if (ads && window.fbq) {
      window.fbq("track", "PageView");
    }
  }, [pathname, analytics, ads]);

  return (
    <>
      {gtagId && (analytics || ads) ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gtagId}`}
            strategy="afterInteractive"
          />
          {/* consent-encoded id: a consent upgrade injects a fresh (uncached) init */}
          <Script id={`gtag-init-${state}`} strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${
              analytics && GA ? `gtag('config','${GA}');` : ""
            }${ads && ADS ? `gtag('config','${ADS}');` : ""}`}
          </Script>
        </>
      ) : null}

      {META && ads ? (
        <Script id={`meta-pixel-${state}`} strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META}');fbq('track','PageView');`}
        </Script>
      ) : null}
    </>
  );
}
