import { useState } from "react";

import { Layout } from "@/components/site/Layout";
import { LocLink } from "@/components/site/LocLink";
import {
  FaqList,
  GuideCard,
  Img,
  PageHead,
  PhotoGrid,
  Section,
  TourCard,
  TourGrid,
} from "@/components/site/parts";
import { fmtDate } from "@/content/format";
import type {
  loadAbout,
  loadDestination,
  loadFaq,
  loadGuide,
  loadGuides,
  loadLegal,
  loadSimple,
} from "@/content/load";
import { PHOTO_KEYS, PHOTOS } from "@/content/photos";
import { DEST_SLUGS, GUIDES, GUIDES_PUBLISHED, LEGAL_SLUGS, SITE, waLink } from "@/content/site";
import type { Photo } from "@/content/types";
import { UI_BY_LOCALE } from "@/content/ui";

type D<T extends (...args: never[]) => unknown> = Awaited<ReturnType<T>>;

export function DestinationView({ data }: { data: D<typeof loadDestination> }) {
  const { locale, id, dest } = data;
  const ui = UI_BY_LOCALE[locale];
  const photo: Photo = id === "salinas" ? "salinas-hero" : "colca-condor";
  return (
    <Layout
      locale={locale}
      page="destination"
      slugs={DEST_SLUGS[id]}
      crumbs={[{ label: dest.name }]}
    >
      <PageHead eyebrow={ui.nav.destinations} title={dest.title} intro={dest.intro} />
      <div className="wrap">
        <Img
          photo={photo}
          locale={locale}
          eager
          wide
          className="aspect-[16/9] w-full rounded-lg object-cover md:aspect-[21/9]"
        />
        <p className="mt-2 text-xs text-muted-foreground">{ui.label.illustrative}</p>
      </div>
      <div className="wrap mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
        {dest.sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-3xl">{s.h}</h2>
            <p className="mt-3 text-muted-foreground">{s.p}</p>
          </section>
        ))}
      </div>
      <Section title={ui.dest.related}>
        <TourGrid cards={data.tours} locale={locale} position="destination" />
      </Section>
      <Section title={ui.section.faq}>
        <FaqList items={dest.faq} />
      </Section>
    </Layout>
  );
}

export function GuidesView({ data }: { data: D<typeof loadGuides> }) {
  const { locale } = data;
  const ui = UI_BY_LOCALE[locale];
  return (
    <Layout locale={locale} page="guides" crumbs={[{ label: ui.nav.guides }]}>
      <PageHead title={ui.guides.h1} intro={ui.guides.intro} />
      <ul className="wrap grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {data.guides.map((g) => (
          <li key={g.id}>
            <GuideCard guide={g} locale={locale} />
          </li>
        ))}
      </ul>
    </Layout>
  );
}

export function GuideView({ data }: { data: D<typeof loadGuide> }) {
  const { locale, id, guide } = data;
  const ui = UI_BY_LOCALE[locale];
  const g = GUIDES[id];
  return (
    <Layout
      locale={locale}
      page="guide"
      slugs={g.slug}
      crumbs={[{ label: ui.nav.guides, page: "guides" }, { label: guide.title }]}
    >
      <article>
        <header className="wrap max-w-4xl pb-8 pt-8">
          <p className="eyebrow text-terra-deep">{ui.nav.guides}</p>
          <h1 className="mt-3 text-4xl md:text-6xl">{guide.title}</h1>
          <p className="mt-4 text-sm text-muted-foreground">
            {ui.guides.author} · {ui.guides.published}{" "}
            <time dateTime={GUIDES_PUBLISHED}>{fmtDate(locale, GUIDES_PUBLISHED)}</time> ·{" "}
            {ui.guides.updated}{" "}
            <time dateTime={GUIDES_PUBLISHED}>{fmtDate(locale, GUIDES_PUBLISHED)}</time>
          </p>
        </header>
        <div className="wrap max-w-4xl">
          <p className="border-l-4 border-terra pl-5 text-xl leading-relaxed">{guide.summary}</p>
          <Img
            photo={g.photo}
            locale={locale}
            eager
            className="mt-8 aspect-[3/2] w-full rounded-lg object-cover"
          />
          <p className="mt-2 text-xs text-muted-foreground">{ui.label.illustrative}</p>
          {guide.sections.map((s) => (
            <section key={s.h} className="mt-10">
              <h2 className="text-3xl md:text-4xl">{s.h}</h2>
              <p className="mt-3 max-w-[70ch] text-lg text-muted-foreground">{s.p}</p>
            </section>
          ))}
        </div>
      </article>
      <Section title={ui.cta.related}>
        <div className="max-w-md">
          <TourCard card={data.tour} locale={locale} position="guide" />
        </div>
      </Section>
    </Layout>
  );
}

export function GalleryView({ data }: { data: D<typeof loadSimple> }) {
  const { locale } = data;
  const ui = UI_BY_LOCALE[locale];
  const [family, setFamily] = useState<"all" | "salinas" | "colca" | "arequipa">("all");
  const [limit, setLimit] = useState(9);
  const filtered = PHOTO_KEYS.filter((p) => family === "all" || PHOTOS[p].family === family);
  const options = [
    { v: "all", label: ui.gallery.all },
    { v: "salinas", label: ui.family.salinas },
    { v: "colca", label: ui.family.colca },
    { v: "arequipa", label: ui.family.arequipa },
  ] as const;
  return (
    <Layout locale={locale} page="gallery" crumbs={[{ label: ui.nav.gallery }]}>
      <PageHead title={ui.gallery.h1} intro={ui.gallery.intro} />
      <div className="wrap">
        <p className="mb-5 text-sm text-muted-foreground">{ui.label.illustrativeNote}</p>
        <div role="group" aria-label={ui.tours.filterFamily} className="mb-6 flex flex-wrap gap-2">
          {options.map((o) => (
            <button
              key={o.v}
              type="button"
              aria-pressed={family === o.v}
              onClick={() => {
                setFamily(o.v);
                setLimit(9);
              }}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium ${
                family === o.v
                  ? "border-night bg-night text-night-foreground"
                  : "border-border bg-card hover:bg-secondary"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
        <PhotoGrid
          photos={filtered.slice(0, limit)}
          locale={locale}
          className="grid grid-cols-2 gap-3 md:grid-cols-3"
        />
        {filtered.length > limit ? (
          <button
            type="button"
            onClick={() => setLimit(limit + 9)}
            className="btn btn-outline mt-8 text-night"
          >
            {ui.cta.more}
          </button>
        ) : null}
        <div className="mt-12">
          <LocLink
            locale={locale}
            page="tours"
            cta={{ action: "view_all", position: "gallery" }}
            className="btn btn-primary"
          >
            {ui.cta.viewAll}
          </LocLink>
        </div>
      </div>
    </Layout>
  );
}

export function AboutView({ data }: { data: D<typeof loadAbout> }) {
  const { locale, about } = data;
  const ui = UI_BY_LOCALE[locale];
  return (
    <Layout locale={locale} page="about" crumbs={[{ label: ui.nav.about }]}>
      <PageHead title={ui.about.h1} intro={about.intro} />
      <div className="wrap grid gap-x-14 gap-y-10 md:grid-cols-2">
        {about.sections.map((s) => (
          <section key={s.h} className="border-t-2 border-night pt-5">
            <h2 className="text-3xl">{s.h}</h2>
            <p className="mt-3 text-muted-foreground">{s.p}</p>
          </section>
        ))}
      </div>
      <Section title={ui.about.contactTitle}>
        <p>
          {SITE.street}, {SITE.district}, {SITE.city}. {ui.contact.addressNote}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <LocLink
            locale={locale}
            page="tours"
            cta={{ action: "view_all", position: "about" }}
            className="btn btn-primary"
          >
            {ui.cta.viewAll}
          </LocLink>
          <LocLink locale={locale} page="contact" className="btn btn-outline text-night">
            {ui.cta.write}
          </LocLink>
        </div>
      </Section>
    </Layout>
  );
}

export function ReviewsView({ data }: { data: D<typeof loadSimple> }) {
  const { locale } = data;
  const ui = UI_BY_LOCALE[locale];
  return (
    <Layout locale={locale} page="reviews" crumbs={[{ label: ui.nav.reviews }]}>
      <PageHead title={ui.reviews.h1} intro={ui.reviews.intro} />
      <div className="wrap">
        <p className="max-w-2xl rounded-lg border border-border bg-card p-6 text-lg">
          {ui.section.reviewsEmpty}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LocLink
            locale={locale}
            page="book"
            cta={{ action: "request", position: "reviews" }}
            className="btn btn-primary"
          >
            {ui.cta.request}
          </LocLink>
          <a
            href={waLink(ui.wa.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline text-night"
          >
            {ui.cta.whatsappAsk}
          </a>
        </div>
      </div>
    </Layout>
  );
}

export function FaqView({ data }: { data: D<typeof loadFaq> }) {
  const { locale, faq } = data;
  const ui = UI_BY_LOCALE[locale];
  return (
    <Layout locale={locale} page="faq" crumbs={[{ label: ui.nav.faq }]}>
      <PageHead title={ui.faqPage.h1} intro={ui.faqPage.intro} />
      <div className="wrap max-w-4xl space-y-10">
        {faq.map((item) => (
          <section key={item.q}>
            <h2 className="eyebrow font-sans text-terra-deep">{item.cat}</h2>
            <h3 className="mt-2 text-3xl">{item.q}</h3>
            <p className="mt-3 text-muted-foreground">{item.a}</p>
          </section>
        ))}
        <div className="flex flex-col gap-3 border-t border-border pt-8 sm:flex-row">
          <LocLink
            locale={locale}
            page="legal"
            slug={LEGAL_SLUGS.cancelacion[locale]}
            className="btn btn-outline text-night"
          >
            {ui.section.policyLink}
          </LocLink>
          <LocLink locale={locale} page="contact" className="btn btn-primary">
            {ui.cta.write}
          </LocLink>
        </div>
      </div>
    </Layout>
  );
}

export function LegalView({ data }: { data: D<typeof loadLegal> }) {
  const { locale, id, doc } = data;
  const ui = UI_BY_LOCALE[locale];
  return (
    <Layout locale={locale} page="legal" slugs={LEGAL_SLUGS[id]} crumbs={[{ label: doc.title }]}>
      <PageHead eyebrow={ui.footer.legal} title={doc.title} />
      <div className="wrap max-w-3xl space-y-5 text-lg">
        {doc.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p className="pt-4 text-sm text-muted-foreground">
          {ui.label.verified} {fmtDate(locale, SITE.verified)}
        </p>
        <LocLink locale={locale} page="home" className="link inline-flex min-h-9 items-center">
          {ui.cta.backHome}
        </LocLink>
      </div>
    </Layout>
  );
}
