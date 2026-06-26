import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";

// Real, content-bearing routes only — placeholder "coming soon" pages are left
// out until they have real content. /search is noindex; /admin and /api excluded.
const ROUTES = [
  "",
  "/offers",
  "/how-to-book",
  "/contacts",
  "/privacy",
  "/terms",
  "/privacy-choices",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
