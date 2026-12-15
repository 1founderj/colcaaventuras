import { notFound } from "@tanstack/react-router";

import { fmtAlt } from "./format";
import { abs, crumbsLd, faqLd, orgLd, type Seo } from "./seo";
import { DEST_SLUGS, findBySlug, GUIDES, GUIDES_PUBLISHED, href, LEGAL_SLUGS, SITE } from "./site";
import { FEATURED, STAR, TOUR_ORDER, TOURS } from "./tours";
import {
  GUIDE_IDS,
  type GuideId,
  type Locale,
  type LocaleContent,
  type QA,
  type StaticPage,
  type TourId,
} from "./types";
import { UI_BY_LOCALE } from "./ui";

// One chunk per language: only the requested locale's long texts are loaded.
const loaders: Record<Locale, () => Promise<{ default: LocaleContent }>> = {
  es: () => import("./locale/es"),
  en: () => import("./locale/en"),
  fr: () => import("./locale/fr"),
  de: () => import("./locale/de"),
};
export async function getContent(locale: Locale): Promise<LocaleContent> {
  return (await loaders[locale]()).default;
}

export type TourCardData = { id: TourId; name: string; summary: string };
export type GuideCardData = { id: GuideId; title: string; summary: string };

const card = (c: LocaleContent, id: TourId): TourCardData => ({
  id,
  name: c.tours[id].name,
  summary: c.tours[id].summary,
});
const guideCard = (c: LocaleContent, id: GuideId): GuideCardData => ({
  id,
  title: c.guides[id].title,
  summary: c.guides[id].summary,
});
const staticSeo = (
  c: LocaleContent,
  locale: Locale,
  page: StaticPage,
  extra?: Partial<Seo>,
): Seo => ({
  locale,
  page,
  title: c.meta[page].title,
  description: c.meta[page].description,
  ...extra,
});
const tourNames = (c: LocaleContent) => TOUR_ORDER.map((id) => ({ id, name: c.tours[id].name }));

export function tourFaq(locale: Locale, id: TourId): QA[] {
  const ui = UI_BY_LOCALE[locale];
  const t = TOURS[id];
  const extras = t.excludes.map((e) => {
    const label = ui.items[e.k] ?? e.k;
    return e.price ? `${label} (S/ ${e.price})` : label;
  });
  return [
    {
      q: ui.tourFaq.altQ,
      a: t.maxAlt ? ui.tourFaq.altA(fmtAlt(locale, t.maxAlt)) : ui.tourFaq.altUnknown,
    },
    {
      q: ui.tourFaq.extraQ,
      a: extras.length ? ui.tourFaq.extraA(extras.join("; ")) : ui.tourFaq.extraNone,
    },
    {
      q: ui.tourFaq.langQ,
      a: t.guideLangs
        ? ui.tourFaq.langA(t.guideLangs.map((l) => ui.lang[l]).join(" / "))
        : ui.tourFaq.langUnknown,
    },
    { q: ui.tourFaq.cancelQ, a: ui.tourFaq.cancelA },
  ];
}

export async function loadHome(locale: Locale) {
  const c = await getContent(locale);
  return {
    locale,
    seo: staticSeo(c, locale, "home", {
      jsonLd: [orgLd, { "@type": "WebSite", name: SITE.name, url: SITE.url, inLanguage: locale }],
    }),
    star: { ...card(c, STAR), stops: c.tours[STAR].stops },
    salinas: c.salinas,
    featured: FEATURED.map((id) => card(c, id)),
    guides: GUIDE_IDS.slice(0, 3).map((id) => guideCard(c, id)),
    faq: c.faq.slice(0, 4),
  };
}

export async function loadTours(locale: Locale) {
  const c = await getContent(locale);
  return { locale, seo: staticSeo(c, locale, "tours"), tours: TOUR_ORDER.map((id) => card(c, id)) };
}

export async function loadTour(locale: Locale, slug: string) {
  const id = findBySlug(TOURS, locale, slug);
  if (!id) throw notFound();
  const c = await getContent(locale);
  const ui = UI_BY_LOCALE[locale];
  const t = TOURS[id];
  const text = c.tours[id];
  const faq = tourFaq(locale, id);
  const path = href(locale, "tour", t.slug[locale]);
  const seo: Seo = {
    locale,
    page: "tour",
    slugs: t.slug,
    title: `${text.name} | ${SITE.name}`,
    description: text.summary.slice(0, 158),
    jsonLd: [
      {
        "@type": "TouristTrip",
        name: text.name,
        description: text.summary,
        url: abs(path),
        inLanguage: locale,
        provider: { "@type": "TravelAgency", name: SITE.name, url: SITE.url },
        itinerary: {
          "@type": "ItemList",
          itemListElement: t.stops.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.place,
          })),
        },
        ...(t.pricePEN && t.status === "confirmed"
          ? {
              offers: { "@type": "Offer", price: t.pricePEN, priceCurrency: "PEN", url: abs(path) },
            }
          : {}),
      },
      crumbsLd([
        { name: ui.nav.home, path: href(locale, "home") },
        { name: ui.nav.tours, path: href(locale, "tours") },
        { name: text.name, path },
      ]),
      faqLd(faq),
    ],
  };
  return {
    locale,
    seo,
    id,
    text,
    faq,
    salinas: id === STAR ? c.salinas : null,
    related: t.related.map((r) => card(c, r)),
    guides: GUIDE_IDS.filter((g) => GUIDES[g].tour === id).map((g) => guideCard(c, g)),
  };
}

export async function loadDestination(locale: Locale, slug: string) {
  const id = findBySlug(DEST_SLUGS, locale, slug);
  if (!id) throw notFound();
  const c = await getContent(locale);
  const dest = c.destinations[id];
  const seo: Seo = {
    locale,
    page: "destination",
    slugs: DEST_SLUGS[id],
    title: `${dest.title} | ${SITE.name}`.slice(0, 70),
    description: dest.intro.slice(0, 158),
    jsonLd: [faqLd(dest.faq)],
  };
  return {
    locale,
    seo,
    id,
    dest,
    tours: TOUR_ORDER.filter((t) => TOURS[t].family === id).map((t) => card(c, t)),
  };
}

export async function loadGuides(locale: Locale) {
  const c = await getContent(locale);
  return {
    locale,
    seo: staticSeo(c, locale, "guides"),
    guides: GUIDE_IDS.map((id) => guideCard(c, id)),
  };
}

export async function loadGuide(locale: Locale, slug: string) {
  const id = findBySlug(GUIDES, locale, slug);
  if (!id) throw notFound();
  const c = await getContent(locale);
  const guide = c.guides[id];
  const seo: Seo = {
    locale,
    page: "guide",
    slugs: GUIDES[id].slug,
    title: `${guide.title} | ${SITE.name}`,
    description: guide.summary.slice(0, 158),
    type: "article",
    jsonLd: [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.summary,
        inLanguage: locale,
        datePublished: GUIDES_PUBLISHED,
        dateModified: GUIDES_PUBLISHED,
        author: { "@type": "Organization", name: SITE.name },
        publisher: { "@type": "Organization", name: SITE.name },
      },
    ],
  };
  return { locale, seo, id, guide, tour: card(c, GUIDES[id].tour) };
}

export async function loadFaq(locale: Locale) {
  const c = await getContent(locale);
  return { locale, seo: staticSeo(c, locale, "faq", { jsonLd: [faqLd(c.faq)] }), faq: c.faq };
}

export async function loadAbout(locale: Locale) {
  const c = await getContent(locale);
  return { locale, seo: staticSeo(c, locale, "about", { jsonLd: [orgLd] }), about: c.about };
}

export async function loadSimple(locale: Locale, page: "gallery" | "reviews") {
  const c = await getContent(locale);
  return { locale, seo: staticSeo(c, locale, page), tours: tourNames(c) };
}

export async function loadContact(locale: Locale) {
  const c = await getContent(locale);
  return { locale, seo: staticSeo(c, locale, "contact", { jsonLd: [orgLd] }), tours: tourNames(c) };
}

export async function loadBook(locale: Locale) {
  const c = await getContent(locale);
  return { locale, seo: staticSeo(c, locale, "book", { noindex: true }), tours: tourNames(c) };
}

export async function loadThanks(locale: Locale) {
  const c = await getContent(locale);
  return { locale, seo: staticSeo(c, locale, "thanks", { noindex: true }), tours: tourNames(c) };
}

export async function loadLegal(locale: Locale, slug: string) {
  const id = findBySlug(LEGAL_SLUGS, locale, slug);
  if (!id) throw notFound();
  const c = await getContent(locale);
  const doc = c.legal[id];
  const seo: Seo = {
    locale,
    page: "legal",
    slugs: LEGAL_SLUGS[id],
    title: `${doc.title} | ${SITE.name}`,
    description: (doc.paras[0] ?? doc.title).slice(0, 158),
  };
  return { locale, seo, id, doc };
}

// Search params of the booking and thank-you pages.
export type BookSearch = {
  tour?: string;
  date?: string;
  adults?: number;
  ref?: string;
  people?: number;
};
export function bookSearch(search: Record<string, unknown>): BookSearch {
  const out: BookSearch = {};
  const str = (key: string) => {
    const v = search[key];
    return typeof v === "string" && v.length < 80
      ? v
      : typeof v === "number"
        ? String(v)
        : undefined;
  };
  const num = (key: string) => {
    const n = Number(search[key]);
    return Number.isInteger(n) && n > 0 && n < 100 ? n : undefined;
  };
  const tour = str("tour");
  const date = str("date");
  const ref = str("ref");
  const adults = num("adults");
  const people = num("people");
  if (tour) out.tour = tour;
  if (date) out.date = date;
  if (ref) out.ref = ref;
  if (adults) out.adults = adults;
  if (people) out.people = people;
  return out;
}

export type ToursSearch = { f?: string; d?: string };
export function toursSearch(search: Record<string, unknown>): ToursSearch {
  const out: ToursSearch = {};
  const f = search["f"];
  const d = search["d"];
  if (f === "salinas" || f === "colca" || f === "arequipa") out.f = f;
  if (d === "short" || d === "long") out.d = d;
  return out;
}
