import { href, LOCALE_TAGS, type PageKey, SITE } from "./site";
import { LOCALES, type L, type Locale } from "./types";

export type Seo = {
  locale: Locale;
  page: PageKey;
  title: string;
  description: string;
  slugs?: L;
  noindex?: boolean;
  type?: "website" | "article";
  jsonLd?: Record<string, unknown>[];
};

export function abs(path: string): string {
  return `${SITE.url}${path === "/" ? "/" : path}`;
}

export function pagePaths(page: PageKey, slugs?: L): L {
  return {
    es: href("es", page, slugs?.es),
    en: href("en", page, slugs?.en),
    fr: href("fr", page, slugs?.fr),
    de: href("de", page, slugs?.de),
  };
}

// head() for every content route: unique title/description, canonical, reciprocal hreflang
// with x-default on Spanish, and JSON-LD built from the same data the page renders.
export function headFor(seo: Seo | undefined) {
  if (!seo) {
    return {
      meta: [{ title: SITE.name }, { name: "robots", content: "noindex" }],
    };
  }
  const paths = pagePaths(seo.page, seo.slugs);
  const url = abs(paths[seo.locale]);
  return {
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { property: "og:title", content: seo.title },
      { property: "og:description", content: seo.description },
      { property: "og:type", content: seo.type ?? "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: LOCALE_TAGS[seo.locale].replace("-", "_") },
      { property: "og:site_name", content: SITE.name },
      { name: "twitter:card", content: "summary_large_image" },
      ...(seo.noindex ? [{ name: "robots", content: "noindex" }] : []),
    ],
    links: seo.noindex
      ? []
      : [
          { rel: "canonical", href: url },
          ...LOCALES.map((l) => ({
            rel: "alternate",
            hrefLang: LOCALE_TAGS[l],
            href: abs(paths[l]),
          })),
          { rel: "alternate", hrefLang: "x-default", href: abs(paths.es) },
        ],
    scripts: (seo.jsonLd ?? []).map((item) => ({
      type: "application/ld+json",
      children: JSON.stringify({ "@context": "https://schema.org", ...item }),
    })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function crumbsLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((i, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: i.name,
      item: abs(i.path),
    })),
  };
}

export const orgLd = {
  "@type": "TravelAgency",
  name: SITE.name,
  url: SITE.url,
  telephone: `+${SITE.whatsapp}`,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.street,
    addressLocality: SITE.city,
    addressCountry: SITE.country,
  },
  openingHours: "Mo-Su 00:00-24:00",
};
