import type { MetadataRoute } from "next";
import { getBaseUrl } from "@/lib/seo";

/** Chemins non indexables — Waste Crawl API (Sem.1). */
const DISALLOW_WASTE = ["/api/"];

/**
 * Triade Sem.3 : host = SITE_URL canonique, sitemaps alignés.
 * Robots IA : recherche autorisée (citations), entraînement refusé.
 * Manifeste GEO : /llms.txt et /llms-full.txt (fichiers public/, pas listés ici —
 * les crawlers les découvrent via convention + headers Link).
 */
export default function robots(): MetadataRoute.Robots {
  const base = getBaseUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOW_WASTE,
      },
      /** Robots de recherche IA : autorisés (citations dans les réponses). */
      {
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "Claude-SearchBot",
          "Claude-User",
          "PerplexityBot",
          "Perplexity-User",
          "bingbot",
        ],
        allow: "/",
        disallow: DISALLOW_WASTE,
      },
      /** Robots d'entraînement IA : refusés (choix de Karelle, 14/12/2026). */
      {
        userAgent: [
          "GPTBot",
          "ClaudeBot",
          "Google-Extended",
          "Applebot-Extended",
          "CCBot",
          "meta-externalagent",
        ],
        disallow: "/",
      },
    ],
    sitemap: [
      `${base}/sitemap.xml`,
      `${base}/video-sitemap.xml`,
    ],
    host: base,
  };
}
