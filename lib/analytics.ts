// Conversion tracking. gtag.js is a SHARED tag (loaded for GA4 analytics too), so
// tag presence is NOT proof of ads consent. We gate on actual ads consent + GPC,
// re-evaluated at call time, before sending anything to an ad account.

import { adsAllowed } from "@/lib/consent";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID;
const ADS_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;

/** Fire a lead-submission conversion — only with ads consent (and no GPC). */
export function trackLead(): void {
  if (typeof window === "undefined") return;
  if (!adsAllowed()) return; // user rejected ads or GPC is on -> send nothing

  if (window.gtag && ADS_ID) {
    window.gtag("event", "conversion", {
      send_to: ADS_LABEL ? `${ADS_ID}/${ADS_LABEL}` : ADS_ID,
    });
  }
  if (window.fbq) {
    window.fbq("track", "Lead");
  }
}
