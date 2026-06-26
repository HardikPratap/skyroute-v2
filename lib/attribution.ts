// First-touch ad attribution. Captured at LANDING (URL params are gone after
// navigation), stored in a cookie, read at lead submit. See PLAN §3 (Lead).

export const ATTRIBUTION_COOKIE = "ts_attr";
const MAX_AGE = 60 * 60 * 24 * 90; // 90 days

const PARAM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
] as const;

export type Attribution = Partial<Record<string, string>>;

function secureFlag(): string {
  return typeof location !== "undefined" && location.protocol === "https:"
    ? "; secure"
    : "";
}

/** Run once on first client load. First-touch: never overwrites an existing cookie. */
export function captureAttribution(): void {
  if (typeof document === "undefined") return;
  if (new RegExp(`(?:^|;\\s*)${ATTRIBUTION_COOKIE}=`).test(document.cookie)) {
    return; // already captured (first-touch wins)
  }

  const params = new URLSearchParams(window.location.search);
  const data: Attribution = {};
  for (const key of PARAM_KEYS) {
    const value = params.get(key);
    if (value) data[key] = value;
  }
  data.landingPage = window.location.pathname + window.location.search;
  // only http(s) referrers (mobile in-app browsers emit android-app://, intent://)
  if (/^https?:\/\//i.test(document.referrer)) data.referrer = document.referrer;

  // Only set a cookie when there is real attribution (a param or referrer).
  const hasSignal = PARAM_KEYS.some((k) => data[k]) || Boolean(data.referrer);
  if (!hasSignal) return;

  document.cookie = `${ATTRIBUTION_COOKIE}=${encodeURIComponent(
    JSON.stringify(data)
  )}; path=/; max-age=${MAX_AGE}; samesite=lax${secureFlag()}`;
}

export function getAttribution(): Attribution {
  if (typeof document === "undefined") return {};
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${ATTRIBUTION_COOKIE}=([^;]+)`)
  );
  if (!match) return {};
  try {
    return JSON.parse(decodeURIComponent(match[1])) as Attribution;
  } catch {
    return {};
  }
}
