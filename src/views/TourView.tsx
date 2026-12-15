import { Check, Minus } from "lucide-react";
import { useEffect } from "react";

import { Itinerary } from "@/components/site/Itinerary";
import { Layout } from "@/components/site/Layout";
import { LocLink } from "@/components/site/LocLink";
import { FaqList, GuideCard, PhotoGrid, Section, TourGrid } from "@/components/site/parts";
import { fmtAlt, fmtDate, fmtPrice } from "@/content/format";
import type { loadTour } from "@/content/load";
import { href, LEGAL_SLUGS, SITE, waLink } from "@/content/site";
import { TOURS } from "@/content/tours";
import { UI_BY_LOCALE } from "@/content/ui";
import { todayInArequipa } from "@/lib/leads";
import { track } from "@/lib/track";

type Data = Awaited<ReturnType<typeof loadTour>>;

export function TourView({ data }: { data: Data }) {
  const { locale, id, text } = data;
  const ui = UI_BY_LOCALE[locale];
  const t = TOURS[id];
  const provisional = t.status === "provisional";
  const action = provisional ? "enquire" : "request";
  const ctaLabel = provisional ? ui.cta.enquire : ui.cta.request;
  const waText = ui.wa.enquiry(text.name);

  useEffect(() => {
    track("view_tour", { tour_id: id, locale, page_type: "tour" });
  }, [id, locale]);

  const facts: { k: string; v: string }[] = [
    { k: ui.label.duration, v: ui.dur[t.dur] },
    { k: ui.label.departure, v: t.depart ?? ui.label.tbc },
    { k: ui.label.back, v: t.back ?? ui.label.tbc },
    { k: ui.label.maxAlt, v: t.maxAlt ? fmtAlt(locale, t.maxAlt) : ui.label.tbc },
    { k: ui.label.difficulty, v: t.difficulty ? ui.difficulty[t.difficulty] : ui.label.tbc },
    { k: ui.label.hike, v: t.hike ?? ui.label.tbc },
    { k: ui.label.group, v: t.groupMax ? ui.label.groupMax(t.groupMax) : ui.label.tbc },
    {
      k: ui.label.guideLangs,
      v: t.guideLangs ? t.guideLangs.map((l) => ui.lang[l]).join(" / ") : ui.label.tbc,
    },
  ];

  const bookingCard = (
    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
      <p className="text-sm text-muted-foreground">{ui.label.price}</p>
      {t.pricePEN ? (
        <p className="font-display text-5xl font-semibold text-night">
          {fmtPrice(t.pricePEN)}{" "}
          <span className="font-sans text-base font-normal text-muted-foreground">
            {ui.label.perPerson}
          </span>
        </p>
      ) : (
        <p className="font-display text-3xl font-semibold text-night">{ui.label.onRequest}</p>
      )}
      <form
        method="get"
        action={href(locale, "book")}
        className="mt-5 space-y-4"
        onSubmit={() => track("booking_start", { tour_id: id, locale })}
      >
        <input type="hidden" name="tour" value={id} />
        <div>
          <label htmlFor="card-date" className="block text-sm font-medium">
            {ui.form.date}
          </label>
          <input
            id="card-date"
            name="date"
            type="date"
            min={todayInArequipa()}
            className="mt-1 h-11 w-full rounded border border-input bg-background px-3"
          />
        </div>
        <div>
          <label htmlFor="card-adults" className="block text-sm font-medium">
            {ui.form.adults}
          </label>
          <select
            id="card-adults"
            name="adults"
            defaultValue="2"
            className="mt-1 h-11 w-full rounded border border-input bg-background px-3"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          data-tour-id={id}
          data-cta-action={action}
          data-cta-position="booking-card"
          className="btn btn-primary w-full"
        >
          {ctaLabel}
        </button>
      </form>
      <p className="mt-4 text-sm text-muted-foreground">{ui.section.policy[2]}</p>
      <a
        href={waLink(waText)}
        target="_blank"
        rel="noopener noreferrer"
        data-tour-id={id}
        onClick={() => track("whatsapp_click", { tour_id: id, locale, origin: "booking-card" })}
        className="btn btn-outline mt-3 w-full text-night"
      >
        {ui.cta.whatsappAsk}
      </a>
      <p className="mt-4 text-xs text-muted-foreground">
        {ui.label.verified} {fmtDate(locale, SITE.verified)}
      </p>
    </div>
  );

  const list = (keys: string[], ok: boolean) =>
    keys.length ? (
      <ul className="space-y-2.5">
        {keys.map((k) => (
          <li key={k} className="flex gap-2.5">
            {ok ? (
              <Check className="mt-1 size-4 shrink-0 text-terra-deep" aria-hidden="true" />
            ) : (
              <Minus className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            )}
            <span>{k}</span>
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-muted-foreground">{ui.label.tbc}</p>
    );

  return (
    <Layout
      locale={locale}
      page="tour"
      slugs={t.slug}
      tourId={id}
      waText={waText}
      crumbs={[{ label: ui.nav.tours, page: "tours" }, { label: text.name }]}
    >
      <header className="wrap pb-8 pt-6">
        <p className="eyebrow text-terra-deep">
          {ui.family[t.family]} · {ui.dur[t.dur]}
        </p>
        <h1 className="mt-3 max-w-4xl text-5xl md:text-6xl">{text.name}</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{text.summary}</p>
        {provisional ? (
          <p
            role="note"
            className="mt-6 max-w-3xl rounded-lg border border-terra bg-sand p-4 text-[0.9375rem]"
          >
            <strong className="font-semibold">{ui.label.provisional}.</strong>{" "}
            {ui.label.provisionalNote}
          </p>
        ) : null}
      </header>

      <div className="wrap">
        <PhotoGrid
          photos={t.photos}
          locale={locale}
          className="grid grid-cols-2 gap-2 md:grid-cols-4"
        />
        <p className="mt-2 text-xs text-muted-foreground">{ui.label.illustrativeNote}</p>
      </div>

      <div className="wrap mt-10 grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-14">
          <section aria-labelledby="facts">
            <h2 id="facts" className="text-3xl">
              {ui.section.quickFacts}
            </h2>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-border py-6 sm:grid-cols-4">
              {facts.map((f) => (
                <div key={f.k}>
                  <dt className="text-sm text-muted-foreground">{f.k}</dt>
                  <dd className="mt-0.5 font-semibold">{f.v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="highlights">
            <h2 id="highlights" className="text-3xl">
              {ui.section.highlights}
            </h2>
            <div className="mt-5">{list(text.highlights, true)}</div>
          </section>

          {data.salinas ? (
            <section aria-labelledby="experience">
              <p className="eyebrow text-terra-deep">{ui.section.experience}</p>
              <h2 id="experience" className="mt-2 text-4xl">
                {ui.home.h1}
              </h2>
              <p className="mt-4 text-lg">{data.salinas.intro}</p>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                {data.salinas.moments.map((m) => (
                  <div key={m.title}>
                    <h3 className="text-2xl">{m.title}</h3>
                    <p className="mt-2 text-[0.9375rem] text-muted-foreground">{m.text}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-muted-foreground">{ui.home.fauna}</p>
            </section>
          ) : null}

          <section aria-labelledby="itinerary" id="itinerario">
            <h2 id="itinerary" className="text-4xl">
              {ui.section.itinerary}
            </h2>
            <p className="mt-3 text-muted-foreground">{ui.section.itineraryIntro}</p>
            <p className="mt-1 text-sm text-muted-foreground">{ui.section.sequenceNote}</p>
            <div className="mt-6 border-b border-border">
              <Itinerary stops={t.stops} texts={text.stops} locale={locale} />
            </div>
          </section>

          <section className="grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="text-3xl">{ui.section.includes}</h2>
              <div className="mt-5">
                {list(
                  t.includes.map((k) => ui.items[k] ?? k),
                  true,
                )}
              </div>
            </div>
            <div>
              <h2 className="text-3xl">{ui.section.excludes}</h2>
              <div className="mt-5">
                {list(
                  t.excludes.map(
                    (e) => `${ui.items[e.k] ?? e.k}${e.price ? ` · ${fmtPrice(e.price)}` : ""}`,
                  ),
                  false,
                )}
              </div>
            </div>
          </section>

          <section className="grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="text-3xl">{ui.section.bring}</h2>
              <div className="mt-5">
                {list(
                  t.bring.map((k) => ui.items[k] ?? k),
                  true,
                )}
              </div>
            </div>
            <div>
              <h2 className="text-3xl">{ui.section.altitude}</h2>
              {t.difficulty ? (
                <p className="mt-5">
                  <strong className="font-semibold">{ui.difficulty[t.difficulty]}.</strong>{" "}
                  {ui.difficultyHelp[t.difficulty]}
                </p>
              ) : null}
              <p className="mt-3 text-muted-foreground">{ui.section.altitudeText}</p>
            </div>
          </section>

          <section className="grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="text-3xl">{ui.section.pickup}</h2>
              <p className="mt-5 text-muted-foreground">{ui.section.pickupText}</p>
              <a
                href={SITE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link mt-3 inline-flex min-h-9 items-center"
              >
                {ui.contact.map}
              </a>
            </div>
            <div>
              <h2 className="text-3xl">{ui.section.conditions}</h2>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-muted-foreground">
                {ui.section.policy.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p className="mt-3 text-muted-foreground">{ui.section.weather}</p>
              <LocLink
                locale={locale}
                page="legal"
                slug={LEGAL_SLUGS.cancelacion[locale]}
                className="link mt-3 inline-flex min-h-9 items-center"
              >
                {ui.section.policyLink}
              </LocLink>
            </div>
          </section>

          <section>
            <h2 className="text-3xl">{ui.section.reviews}</h2>
            <p className="mt-4 text-muted-foreground">{ui.section.reviewsEmpty}</p>
          </section>

          <section>
            <h2 className="text-3xl">{ui.section.faq}</h2>
            <div className="mt-5">
              <FaqList items={data.faq} />
            </div>
          </section>

          <button type="button" onClick={() => window.print()} className="no-print link text-sm">
            {ui.cta.print}
          </button>
        </div>

        <aside className="no-print lg:sticky lg:top-24 lg:self-start">{bookingCard}</aside>
      </div>

      {data.guides.length ? (
        <Section title={ui.section.relatedGuides}>
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {data.guides.map((g) => (
              <li key={g.id}>
                <GuideCard guide={g} locale={locale} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section title={ui.section.related}>
        <TourGrid cards={data.related} locale={locale} position="related" />
      </Section>

      <div className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background p-3 lg:hidden">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <p className="min-w-0 truncate font-semibold">
            {t.pricePEN ? `${fmtPrice(t.pricePEN)} ${ui.label.perPerson}` : ui.label.onRequest}
          </p>
          <LocLink
            locale={locale}
            page="book"
            search={{ tour: id }}
            cta={{ tour: id, action, position: "mobile-bar" }}
            className="btn btn-primary shrink-0"
          >
            {ctaLabel}
          </LocLink>
        </div>
      </div>
    </Layout>
  );
}
