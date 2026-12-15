import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, X } from "lucide-react";
import { useState, type ReactNode } from "react";

import { fmtAlt, fmtPrice } from "@/content/format";
import type { GuideCardData, TourCardData } from "@/content/load";
import { PHOTOS } from "@/content/photos";
import { GUIDES } from "@/content/site";
import { TOURS } from "@/content/tours";
import type { Locale, Photo, QA } from "@/content/types";
import { UI_BY_LOCALE } from "@/content/ui";

import { LocLink } from "./LocLink";

export function Img({
  photo,
  locale,
  className,
  eager,
  wide,
}: {
  photo: Photo;
  locale: Locale;
  className?: string;
  eager?: boolean;
  wide?: boolean;
}) {
  return (
    <img
      src={PHOTOS[photo].url}
      alt={UI_BY_LOCALE[locale].photos[photo]}
      width={wide ? 1920 : 1400}
      height={wide ? 1080 : 933}
      loading={eager ? undefined : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : undefined}
      className={className}
    />
  );
}

export function PageHead({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="wrap pb-10 pt-10 md:pt-14">
      {eyebrow ? <p className="eyebrow text-terra-deep">{eyebrow}</p> : null}
      <h1 className="mt-3 max-w-4xl text-5xl md:text-6xl">{title}</h1>
      {intro ? <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{intro}</p> : null}
    </header>
  );
}

export function TourCard({
  card,
  locale,
  position,
}: {
  card: TourCardData;
  locale: Locale;
  position: string;
}) {
  const ui = UI_BY_LOCALE[locale];
  const t = TOURS[card.id];
  const photo = t.photos[0] ?? "salinas-hero";
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card">
      <div className="relative aspect-[3/2] overflow-hidden">
        <Img
          photo={photo}
          locale={locale}
          className="size-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded bg-night px-2.5 py-1 text-xs font-semibold text-night-foreground">
          {ui.family[t.family]}
        </span>
        {t.status === "provisional" ? (
          <span className="absolute right-3 top-3 rounded bg-sand px-2.5 py-1 text-xs font-semibold text-foreground">
            {ui.label.provisional}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[1.7rem]">
          <LocLink
            locale={locale}
            page="tour"
            slug={t.slug[locale]}
            cta={{ tour: t.id, action: "view_tour", position }}
            className="after:absolute after:inset-0 hover:text-terra-deep"
          >
            {card.name}
          </LocLink>
        </h3>
        <p className="mt-2 text-[0.9375rem] text-muted-foreground">{card.summary}</p>
        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-border pt-4 text-sm">
          <div>
            <dt className="text-muted-foreground">{ui.label.duration}</dt>
            <dd className="font-medium">{ui.dur[t.dur]}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{ui.label.maxAlt}</dt>
            <dd className="font-medium">{t.maxAlt ? fmtAlt(locale, t.maxAlt) : ui.label.tbc}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{ui.label.group}</dt>
            <dd className="font-medium">
              {t.groupMax ? ui.label.groupMax(t.groupMax) : ui.label.tbc}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{ui.label.price}</dt>
            <dd className="font-medium">
              {t.pricePEN ? `${fmtPrice(t.pricePEN)} ${ui.label.perPerson}` : ui.label.onRequest}
            </dd>
          </div>
        </dl>
        <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-terra-deep">
          {ui.cta.viewTour} <ArrowRight className="size-4" aria-hidden="true" />
        </p>
      </div>
    </article>
  );
}

export function TourGrid({
  cards,
  locale,
  position,
}: {
  cards: TourCardData[];
  locale: Locale;
  position: string;
}) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => (
        <li key={c.id} className="relative">
          <TourCard card={c} locale={locale} position={position} />
        </li>
      ))}
    </ul>
  );
}

export function GuideCard({ guide, locale }: { guide: GuideCardData; locale: Locale }) {
  const ui = UI_BY_LOCALE[locale];
  const g = GUIDES[guide.id];
  return (
    <article className="relative flex flex-col">
      <div className="aspect-[3/2] overflow-hidden rounded-lg">
        <Img photo={g.photo} locale={locale} className="size-full object-cover" />
      </div>
      <h3 className="mt-4 text-2xl">
        <LocLink
          locale={locale}
          page="guide"
          slug={g.slug[locale]}
          className="after:absolute after:inset-0 hover:text-terra-deep"
        >
          {guide.title}
        </LocLink>
      </h3>
      <p className="mt-2 line-clamp-3 text-[0.9375rem] text-muted-foreground">{guide.summary}</p>
      <p className="mt-3 text-sm font-semibold text-terra-deep">{ui.cta.readGuide}</p>
    </article>
  );
}

export function FaqList({ items }: { items: QA[] }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-medium [&::-webkit-details-marker]:hidden">
            {item.q}
            <span
              aria-hidden="true"
              className="shrink-0 text-2xl text-terra-deep transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="max-w-3xl pb-5 text-muted-foreground">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function PhotoGrid({
  photos,
  locale,
  className,
}: {
  photos: Photo[];
  locale: Locale;
  className?: string;
}) {
  const ui = UI_BY_LOCALE[locale];
  const [open, setOpen] = useState<Photo | null>(null);
  return (
    <>
      <ul className={className}>
        {photos.map((p, i) => (
          <li key={p} className={i === 0 ? "col-span-2 row-span-2" : undefined}>
            <button
              type="button"
              onClick={() => setOpen(p)}
              className="group relative block size-full overflow-hidden rounded-lg"
              aria-label={`${ui.gallery.open}: ${ui.photos[p]}`}
            >
              <Img
                photo={p}
                locale={locale}
                eager={i === 0}
                className="aspect-[3/2] size-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>
      <Dialog.Root open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-night/90" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4"
          >
            {open ? (
              <figure className="max-h-full max-w-5xl">
                <Img
                  photo={open}
                  locale={locale}
                  className="max-h-[78vh] w-auto rounded-lg object-contain"
                />
                <figcaption className="mt-3 text-center text-night-foreground">
                  <Dialog.Title className="font-sans text-base font-medium">
                    {ui.photos[open]}
                  </Dialog.Title>
                  <span className="text-sm text-night-foreground/75">{ui.label.illustrative}</span>
                </figcaption>
              </figure>
            ) : null}
            <Dialog.Close className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-night-foreground text-night">
              <X className="size-5" aria-hidden="true" />
              <span className="sr-only">{ui.gallery.closeLightbox}</span>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}

export function Section({
  title,
  eyebrow,
  children,
  id,
  className,
}: {
  title?: string;
  eyebrow?: string;
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`wrap py-12 md:py-16 ${className ?? ""}`}>
      {eyebrow ? <p className="eyebrow text-terra-deep">{eyebrow}</p> : null}
      {title ? <h2 className="mt-2 max-w-3xl text-4xl md:text-5xl">{title}</h2> : null}
      <div className={title ? "mt-8" : undefined}>{children}</div>
    </section>
  );
}
