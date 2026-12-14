export const FOUNDER_NAME = "Karelle";
/** Nom complet (mentions légales, Schema Person, À propos) */
export const FOUNDER_FULL_NAME = "Karelle Table";
export const FOUNDER_PHOTO = "/image/pp.jpg";
/** Rôle court (byline) — source de vérité partout */
export const FOUNDER_ROLE = "Visibilité digitale";
/** Phrase signature Karelle — blog, à propos, home, schema */
export const FOUNDER_TAGLINE =
  "Je crée des sites web qui parlent le langage de Google, des IA et de vos futurs clients.";
/** Affichage « Karelle | Visibilité digitale » */
export const FOUNDER_BYLINE = `${FOUNDER_NAME} | ${FOUNDER_ROLE}`;
/** Profil LinkedIn (byline, sameAs) */
export const FOUNDER_LINKEDIN =
  "https://www.linkedin.com/in/karelle-table/";
/** Alt accessible / SEO : nom + signature (E-E-A-T) */
export const FOUNDER_PHOTO_ALT = `${FOUNDER_NAME}, ${FOUNDER_ROLE}. ${FOUNDER_TAGLINE}`;
export const FOUNDER_DIPLOMA = "Diplômée en développement web";
export const FOUNDER_EXPERIENCE = "2 ans d’expérience";
export const BRAND_NAME = "Kopio";
export const BRAND_LOGO = "kopio";
/** Logo carré PNG pour JSON-LD / rich results (min. 112×112). */
export const BRAND_LOGO_IMAGE = "/image/logo-kopio.png";
/** Slogan marque Kopio (footer, OG). */
export const BRAND_SIGNATURE =
  "Être trouvée, retenue et citée par Google, les IA et vos prospects.";
export const CONTACT_EMAIL = "karelle.dev@gmail.com";

/**
 * SEO défaut SERP / OG — lexique de la lectrice (requêtes réelles).
 * Titles SERP : marque Kopio. Karelle = signature / contenu (je), pas le suffixe title.
 * Pas de prix dans title/description (prix = /tarifs).
 */
export const SITE_META_TITLE =
  "Sites web pour coachs et thérapeutes, SEO et IA";
export const SITE_META_DESCRIPTION =
  "Création de sites web optimisés pour Google, l’IA et vos prospects. SEO, GEO et visibilité digitale pour entrepreneuses, indépendantes et entreprises.";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.kopio.eu";

/**
 * Fallback lastmod (sitemap). Préférer CLUSTER_LASTMOD dans content-dates.ts.
 * Bump lors d’une refonte éditoriale globale.
 */
export const SITE_CONTENT_UPDATED = "2026-10-10";

/** Lien Calendly (couleurs natives Calendly) */
export const CALENDLY_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL?.trim() ||
  "https://calendly.com/karelle-dev/30min";

export const HAS_CALENDLY = CALENDLY_URL.length > 10;

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;
