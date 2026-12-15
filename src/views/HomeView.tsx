import { ArrowRight } from "lucide-react";

import { Itinerary } from "@/components/site/Itinerary";
import { Layout } from "@/components/site/Layout";
import { LocLink } from "@/components/site/LocLink";
import { FaqList, GuideCard, Img, Section, TourGrid } from "@/components/site/parts";
import { fmtAlt } from "@/content/format";
import type { loadHome } from "@/content/load";
import { SITE, waLink } from "@/content/site";
import { STAR, TOURS } from "@/content/tours";
import type { Photo } from "@/content/types";
import { UI_BY_LOCALE } from "@/content/ui";
import { track } from "@/lib/track";

const MOMENT_PHOTOS: Photo[] = ["salinas-breakfast", "salinas-flamingos", "salinas-volcanoes"];

export function HomeView({ data }: { data: Awaited<ReturnType<typeof loadHome>> }) {
  const { locale } = data;
  const ui = UI_BY_LOCALE[locale];
  const star = TOURS[STAR];
  const facts = [
    { k: ui.label.duration, v: `${star.depart} – ${star.back}` },
    { k: ui.label.maxAlt, v: star.maxAlt ? fmtAlt(locale, star.maxAlt) : ui.label.tbc },
    { k: ui.label.group, v: star.groupMax ? ui.label.groupMax(star.groupMax) : ui.label.tbc },
    { k: ui.label.guideLangs, v: ui.label.tbc },
    { k: ui.label.pickup, v: ui.label.hotelPickup },
  ];
  return (
    <Layout locale={locale} page="home">
      <section className="relative isolate overflow-hidden bg-night text-night-foreground">
        <Img
          photo="salinas-hero"
          locale={locale}
          eager
          wide
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/55 to-night/20" />
        <div className="wrap flex min-h-[34rem] flex-col justify-end pb-12 pt-28 md:min-h-[42rem] md:pb-16">
          <p className="eyebrow text-rose">{ui.home.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-[2.9rem] md:text-7xl">{ui.home.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg md:text-xl">{ui.home.sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <LocLink
              locale={locale}
              page="tour"
              slug={star.slug[locale]}
              cta={{ tour: STAR, action: "view_tour", position: "hero" }}
              className="btn bg-rose text-foreground hover:bg-sand"
            >
              {ui.cta.viewTour}: {data.star.name}
            </LocLink>
            <LocLink
              locale={locale}
              page="tours"
              cta={{ action: "view_all", position: "hero" }}
              className="btn btn-outline"
            >
              {ui.cta.viewAll}
            </LocLink>
          </div>
        </div>
      </section>

      <section aria-label={ui.section.quickFacts} className="border-b border-border bg-secondary">
        <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-5 py-7 md:grid-cols-5">
          {facts.map((f) => (
            <div key={f.k}>
              <dt className="text-sm text-muted-foreground">{f.k}</dt>
              <dd className="mt-0.5 font-semibold">{f.v}</dd>
            </div>
          ))}
        </dl>
        <p className="wrap pb-5 text-xs text-muted-foreground">
          {ui.label.provisional}: {data.star.name}. {ui.label.illustrativeNote}
        </p>
      </section>

      <Section eyebrow={ui.section.experience} title={ui.home.promise}>
        <p className="max-w-3xl text-lg">{data.salinas.intro}</p>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {data.salinas.moments.map((m, i) => (
            <figure key={m.title}>
              <Img
                photo={MOMENT_PHOTOS[i] ?? "salinas-hero"}
                locale={locale}
                className="aspect-[4/5] w-full rounded-lg object-cover"
              />
              <figcaption className="mt-5">
                <h3 className="text-3xl">{m.title}</h3>
                <p className="mt-2 text-muted-foreground">{m.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <h3 className="mt-16 text-3xl">{ui.home.seasons}</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {(
            [
              { photo: "salinas-flamingos", title: ui.home.rainy, text: data.salinas.rainy },
              { photo: "salinas-dry", title: ui.home.dry, text: data.salinas.dry },
            ] as const
          ).map((s) => (
            <div
              key={s.title}
              className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 rounded-lg border border-border bg-card p-4 sm:grid-cols-[10rem_minmax(0,1fr)]"
            >
              <Img
                photo={s.photo}
                locale={locale}
                className="aspect-square size-full rounded object-cover"
              />
              <div className="min-w-0">
                <p className="font-semibold">{s.title}</p>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">{ui.home.fauna}</p>
      </Section>

      <div className="bg-secondary">
        <Section eyebrow={ui.section.itinerary} title={ui.home.itineraryTitle}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <div className="border-b border-border">
              <Itinerary stops={star.stops} texts={data.star.stops} locale={locale} limit={3} />
            </div>
            <div>
              <p className="text-muted-foreground">{ui.section.itineraryIntro}</p>
              <LocLink
                locale={locale}
                page="tour"
                slug={star.slug[locale]}
                cta={{ tour: STAR, action: "view_tour", position: "itinerary-preview" }}
                className="btn btn-night mt-6"
              >
                {ui.cta.fullItinerary} <ArrowRight className="size-4" aria-hidden="true" />
              </LocLink>
            </div>
          </div>
        </Section>
      </div>

      <Section title={ui.home.whyTitle}>
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {ui.home.why.map((w, i) => (
            <li key={w.t} className="border-t-2 border-night pt-4">
              <p className="font-display text-2xl text-terra-deep">0{i + 1}</p>
              <h3 className="mt-1 text-2xl">{w.t}</h3>
              <p className="mt-2 text-[0.9375rem] text-muted-foreground">{w.p}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={ui.home.featured}>
        <p className="-mt-4 mb-8 max-w-2xl text-muted-foreground">{ui.home.featuredIntro}</p>
        <TourGrid cards={data.featured} locale={locale} position="home-featured" />
        <p className="mt-6 text-sm text-muted-foreground">{ui.section.priceNote}</p>
        <LocLink
          locale={locale}
          page="tours"
          cta={{ action: "view_all", position: "home-featured" }}
          className="btn btn-outline mt-6 text-night"
        >
          {ui.cta.viewAll}
        </LocLink>
      </Section>

      <Section title={ui.section.reviews}>
        <p className="max-w-2xl text-muted-foreground">{ui.section.reviewsEmpty}</p>
        <LocLink
          locale={locale}
          page="reviews"
          className="link mt-3 inline-flex min-h-9 items-center"
        >
          {ui.nav.reviews}
        </LocLink>
      </Section>

      <Section title={ui.home.guidesTitle}>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {data.guides.map((g) => (
            <li key={g.id}>
              <GuideCard guide={g} locale={locale} />
            </li>
          ))}
        </ul>
      </Section>

      <Section title={ui.home.faqTitle}>
        <FaqList items={data.faq} />
        <LocLink locale={locale} page="faq" className="link mt-5 inline-flex min-h-9 items-center">
          {ui.nav.faq}
        </LocLink>
      </Section>

      <section className="wrap">
        <div className="rounded-lg bg-night px-6 py-12 text-night-foreground md:px-14 md:py-16">
          <h2 className="max-w-2xl text-4xl md:text-5xl">{ui.home.finalTitle}</h2>
          <p className="mt-4 max-w-xl text-night-foreground/85">{ui.home.finalText}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <LocLink
              locale={locale}
              page="book"
              cta={{ action: "request", position: "home-final" }}
              className="btn bg-rose text-foreground hover:bg-sand"
            >
              {ui.cta.request}
            </LocLink>
            <a
              href={waLink(ui.wa.general)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { locale, origin: "home-final" })}
              className="btn btn-outline"
            >
              WhatsApp {SITE.whatsappDisplay}
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
