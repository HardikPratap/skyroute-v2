// Cookie-based consent (default-deny). Pixels/analytics (Phase 5) load ONLY when
// the relevant flag is true. Absence of the cookie = undecided = nothing fires.

export type ConsentState = {
  analytics: boolean;
  ads: boolean;
  decidedAt: string;
};

export const CONSENT_COOKIE = "ts_consent";
const MAX_AGE = 60 * 60 * 24 * 180; // 180 days
export const CONSENT_EVENT = "ts-consent-change";

/** Global Privacy Control = a legal opt-out of sale/sharing (i.e. of ads). */
export function gpcEnabled(): boolean {
  return (
    typeof navigator !== "undefined" &&
    (navigator as Navigator & { globalPrivacyControl?: boolean })
      .globalPrivacyControl === true
  );
}

/** Re-evaluated at call time: ads are allowed only with stored consent AND no GPC. */
export function adsAllowed(): boolean {
  const c = getConsent();
  return Boolean(c?.ads) && !gpcEnabled();
}

export function getConsent(): ConsentState | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${CONSENT_COOKIE}=([^;]+)`)
  );
  if (!match) return null;
  try {
    return JSON.parse(decodeURIComponent(match[1])) as ConsentState;
  } catch {
    return null;
  }
}

export function setConsent(choice: {
  analytics: boolean;
  ads: boolean;
}): ConsentState {
  // Honest cookie: never persist ads consent while GPC is asserting an opt-out.
  const state: ConsentState = {
    analytics: choice.analytics,
    ads: choice.ads && !gpcEnabled(),
    decidedAt: new Date().toISOString(),
  };
  if (typeof document !== "undefined") {
    const secure = location.protocol === "https:" ? "; secure" : "";
    document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(
      JSON.stringify(state)
    )}; path=/; max-age=${MAX_AGE}; samesite=lax${secure}`;
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: state }));
  }
  return state;
}
