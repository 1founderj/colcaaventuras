import type { DestId, GuideId, L, LegalId, Locale, TourId } from "./types";

export const SITE = {
  name: "Colca Aventuras",
  // Canonical host defined in docs/PRD.md §6.2.
  url: "https://www.colcaaventuras.com",
  whatsapp: "51971518033",
  whatsappDisplay: "+51 971 518 033",
  email: "lonkohostel@gmail.com",
  street: "Bayoneta 102",
  district: "Barrio San Lázaro, Centro Histórico",
  city: "Arequipa",
  country: "PE",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Bayoneta+102+Arequipa",
  // Pending from the owner: never invent these.
  legalName: null as string | null,
  ruc: null as string | null,
  verified: "2026-12-14",
} as const;

export const LOCALE_NAMES: L = { es: "Español", en: "English", fr: "Français", de: "Deutsch" };
export const LOCALE_TAGS: L = { es: "es-PE", en: "en", fr: "fr", de: "de" };

export const PATHS = {
  home: { es: "/", en: "/en", fr: "/fr", de: "/de" },
  tours: { es: "/tours", en: "/en/tours", fr: "/fr/tours", de: "/de/touren" },
  tour: {
    es: "/tours/$slug",
    en: "/en/tours/$slug",
    fr: "/fr/tours/$slug",
    de: "/de/touren/$slug",
  },
  destination: {
    es: "/destinos/$slug",
    en: "/en/destinations/$slug",
    fr: "/fr/destinations/$slug",
    de: "/de/reiseziele/$slug",
  },
  guides: { es: "/guias", en: "/en/guides", fr: "/fr/guides", de: "/de/reisefuehrer" },
  guide: {
    es: "/guias/$slug",
    en: "/en/guides/$slug",
    fr: "/fr/guides/$slug",
    de: "/de/reisefuehrer/$slug",
  },
  gallery: { es: "/galeria", en: "/en/gallery", fr: "/fr/galerie", de: "/de/galerie" },
  about: { es: "/nosotros", en: "/en/about", fr: "/fr/a-propos", de: "/de/ueber-uns" },
  reviews: { es: "/opiniones", en: "/en/reviews", fr: "/fr/avis", de: "/de/bewertungen" },
  faq: { es: "/preguntas-frecuentes", en: "/en/faq", fr: "/fr/faq", de: "/de/faq" },
  contact: { es: "/contacto", en: "/en/contact", fr: "/fr/contact", de: "/de/kontakt" },
  book: { es: "/reservar", en: "/en/book", fr: "/fr/reserver", de: "/de/buchen" },
  thanks: {
    es: "/reservar/gracias",
    en: "/en/book/thank-you",
    fr: "/fr/reserver/merci",
    de: "/de/buchen/danke",
  },
  legal: {
    es: "/legal/$slug",
    en: "/en/legal/$slug",
    fr: "/fr/mentions-legales/$slug",
    de: "/de/rechtliches/$slug",
  },
} as const satisfies Record<string, L>;
export type PageKey = keyof typeof PATHS;

export function href(locale: Locale, page: PageKey, slug?: string): string {
  const pattern: string = PATHS[page][locale];
  return slug ? pattern.replace("$slug", slug) : pattern;
}

export function localeFromPath(pathname: string): Locale {
  const seg = pathname.split("/")[1];
  return seg === "en" || seg === "fr" || seg === "de" ? seg : "es";
}

export const DEST_SLUGS: Record<DestId, L> = {
  salinas: {
    es: "laguna-de-salinas",
    en: "salinas-lagoon",
    fr: "lagune-de-salinas",
    de: "salinas-lagune",
  },
  colca: { es: "canon-del-colca", en: "colca-canyon", fr: "canyon-de-colca", de: "colca-canyon" },
};

export const LEGAL_SLUGS: Record<LegalId, L> = {
  terminos: {
    es: "terminos-y-condiciones",
    en: "terms-and-conditions",
    fr: "conditions-generales",
    de: "allgemeine-geschaeftsbedingungen",
  },
  cancelacion: {
    es: "cancelacion-y-cambios",
    en: "cancellation-and-changes",
    fr: "annulation-et-modifications",
    de: "stornierung-und-aenderungen",
  },
  privacidad: { es: "privacidad", en: "privacy", fr: "confidentialite", de: "datenschutz" },
  cookies: { es: "cookies", en: "cookies", fr: "cookies", de: "cookies" },
  reclamaciones: {
    es: "libro-de-reclamaciones",
    en: "complaints-book",
    fr: "livre-de-reclamations",
    de: "beschwerdebuch",
  },
  accesibilidad: {
    es: "accesibilidad",
    en: "accessibility",
    fr: "accessibilite",
    de: "barrierefreiheit",
  },
};

export const GUIDES: Record<GuideId, { slug: L; tour: TourId; photo: import("./types").Photo }> = {
  "salinas-guia": {
    slug: {
      es: "laguna-de-salinas-que-ver-mejor-epoca",
      en: "salinas-lagoon-what-to-see-best-time",
      fr: "lagune-de-salinas-que-voir-meilleure-saison",
      de: "salinas-lagune-sehenswertes-beste-reisezeit",
    },
    tour: "salinas-4x4",
    photo: "salinas-hero",
  },
  flamencos: {
    slug: {
      es: "cuando-ver-flamencos-en-arequipa",
      en: "when-to-see-flamingos-in-arequipa",
      fr: "quand-voir-les-flamants-a-arequipa",
      de: "wann-flamingos-in-arequipa-sehen",
    },
    tour: "salinas-desayuno",
    photo: "salinas-flamingos",
  },
  "mal-de-altura": {
    slug: {
      es: "mal-de-altura-en-arequipa-como-aclimatarse",
      en: "altitude-sickness-in-arequipa-how-to-acclimatise",
      fr: "mal-des-montagnes-a-arequipa-acclimatation",
      de: "hoehenkrankheit-in-arequipa-akklimatisierung",
    },
    tour: "misti",
    photo: "misti",
  },
  "salinas-duracion": {
    slug: {
      es: "cuanto-dura-el-tour-a-la-laguna-de-salinas",
      en: "how-long-is-the-salinas-lagoon-tour",
      fr: "combien-de-temps-dure-le-tour-de-la-lagune-de-salinas",
      de: "wie-lange-dauert-die-salinas-lagune-tour",
    },
    tour: "salinas-desayuno",
    photo: "salinas-breakfast",
  },
  "colca-dias": {
    slug: {
      es: "canon-del-colca-en-1-2-o-3-dias",
      en: "colca-canyon-in-1-2-or-3-days",
      fr: "canyon-de-colca-en-1-2-ou-3-jours",
      de: "colca-canyon-in-1-2-oder-3-tagen",
    },
    tour: "colca-full-day",
    photo: "colca-condor",
  },
  "sillar-guia": {
    slug: {
      es: "ruta-del-sillar-que-ver-y-como-prepararse",
      en: "sillar-route-what-to-see-and-how-to-prepare",
      fr: "route-du-sillar-que-voir-et-comment-se-preparer",
      de: "sillar-route-sehenswertes-und-vorbereitung",
    },
    tour: "sillar",
    photo: "sillar",
  },
  "que-llevar": {
    slug: {
      es: "que-llevar-a-un-tour-de-altura-en-arequipa",
      en: "what-to-pack-for-a-high-altitude-tour-in-arequipa",
      fr: "que-prendre-pour-une-excursion-en-altitude-a-arequipa",
      de: "packliste-hoehentour-arequipa",
    },
    tour: "colca-caminata",
    photo: "colca-hike",
  },
  "salinas-o-colca": {
    slug: {
      es: "laguna-de-salinas-o-canon-del-colca",
      en: "salinas-lagoon-or-colca-canyon",
      fr: "lagune-de-salinas-ou-canyon-de-colca",
      de: "salinas-lagune-oder-colca-canyon",
    },
    tour: "colca-full-day",
    photo: "colca-terraces",
  },
};
export const GUIDES_PUBLISHED = "2026-12-14";

export function waLink(text: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function findBySlug<K extends string>(
  table: Record<K, L | { slug: L }>,
  locale: Locale,
  slug: string,
): K | undefined {
  for (const key of Object.keys(table) as K[]) {
    const entry: L | { slug: L } = table[key];
    const nested = (entry as { slug?: L | string }).slug;
    const slugs = typeof nested === "object" ? nested : (entry as L);
    if (slugs[locale] === slug) return key;
  }
  return undefined;
}
