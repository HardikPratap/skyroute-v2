// Canonical site origin for sitemap/robots/metadata. Server/build-only (uses a
// Vercel server env). NOTE: do NOT import into client components.

const explicit = process.env.NEXT_PUBLIC_SITE_URL;
// VERCEL_PROJECT_PRODUCTION_URL is the stable production host (e.g. app.vercel.app),
// NOT the per-deploy preview URL — a safety net if the explicit var is missing.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

// Coerce a bare host (e.g. "travellsolution.us") to a full origin. A value
// without a scheme makes `new URL()` throw ERR_INVALID_URL and kills the build.
function withScheme(value: string): string {
  const v = value.trim();
  if (/^https?:\/\//i.test(v)) return v;
  // localhost stays http; everything else assumes https.
  const proto = /^localhost(:|$)/i.test(v) ? "http" : "https";
  return `${proto}://${v}`;
}

const resolved = withScheme(
  explicit || (vercel ? `https://${vercel}` : "http://localhost:3000")
);

// Fail the build on the real platform if it would otherwise ship localhost URLs.
if (
  process.env.VERCEL &&
  process.env.NODE_ENV === "production" &&
  resolved.includes("localhost")
) {
  throw new Error(
    "NEXT_PUBLIC_SITE_URL (or a Vercel production URL) must be set for production builds"
  );
}

export const SITE_URL = resolved.replace(/\/$/, ""); // no trailing slash
