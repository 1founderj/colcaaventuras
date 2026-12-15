import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Globe, Mail, MapPin, Menu, MessageCircle, X } from "lucide-react";
import { useState, type ReactNode } from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LEGAL_TITLES } from "@/content/legal-titles";
import { pagePaths } from "@/content/seo";
import { DEST_SLUGS, LEGAL_SLUGS, LOCALE_NAMES, type PageKey, SITE, waLink } from "@/content/site";
import { LEGAL_IDS, LOCALES, type L, type Locale } from "@/content/types";
import { UI_BY_LOCALE } from "@/content/ui";
import { track } from "@/lib/track";

import { LocLink } from "./LocLink";

export type Crumb = { label: string; page?: PageKey; slug?: string };

type Props = {
  locale: Locale;
  page: PageKey;
  slugs?: L | undefined;
  crumbs?: Crumb[];
  waText?: string;
  tourId?: string;
  children: ReactNode;
};

function Logo({ locale }: { locale: Locale }) {
  return (
    <LocLink
      locale={locale}
      page="home"
      className="flex items-center gap-2.5 py-2"
      aria-label={SITE.name}
    >
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="6" className="fill-night" />
        <path d="M4 23 12 11l4 6 3-4 9 10z" className="fill-rose" />
        <circle cx="23" cy="9" r="2.5" className="fill-sand" />
      </svg>
      <span className="font-display text-[1.45rem] font-semibold leading-none tracking-tight">
        Colca Aventuras
      </span>
    </LocLink>
  );
}

function LanguageMenu({ locale, paths, page }: { locale: Locale; paths: L; page: PageKey }) {
  const ui = UI_BY_LOCALE[locale];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="inline-flex min-h-11 items-center gap-1.5 rounded px-2 text-sm font-medium hover:bg-secondary">
        <Globe className="size-4" aria-hidden="true" />
        <span className="sr-only">{ui.nav.language}: </span>
        {LOCALE_NAMES[locale]}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {LOCALES.map((l) => (
          <DropdownMenuItem key={l} asChild>
            <Link
              to={paths[l] as "/"}
              lang={l}
              hrefLang={l}
              aria-current={l === locale ? "true" : undefined}
              onClick={() => track("language_switch", { from: locale, to: l, page_type: page })}
              className="min-h-10 cursor-pointer"
            >
              {LOCALE_NAMES[l]}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function Header({ locale, page, paths }: { locale: Locale; page: PageKey; paths: L }) {
  const ui = UI_BY_LOCALE[locale];
  const [open, setOpen] = useState(false);
  const links: { label: string; page: PageKey; slug?: string }[] = [
    { label: ui.nav.tours, page: "tours" },
    { label: ui.family.salinas, page: "destination", slug: DEST_SLUGS.salinas[locale] },
    { label: ui.family.colca, page: "destination", slug: DEST_SLUGS.colca[locale] },
    { label: ui.nav.guides, page: "guides" },
    { label: ui.nav.about, page: "about" },
    { label: ui.nav.contact, page: "contact" },
  ];
  return (
    <header className="no-print sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Logo locale={locale} />
        <nav aria-label={ui.nav.main} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.label}>
                <LocLink
                  locale={locale}
                  page={l.page}
                  slug={l.slug}
                  className="inline-flex min-h-11 items-center rounded px-3 text-[0.9375rem] font-medium hover:bg-secondary"
                >
                  {l.label}
                </LocLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageMenu locale={locale} paths={paths} page={page} />
          <LocLink
            locale={locale}
            page="book"
            cta={{ action: "request", position: "header" }}
            className="btn btn-primary hidden sm:inline-flex"
          >
            {ui.cta.request}
          </LocLink>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger className="inline-flex size-11 items-center justify-center rounded hover:bg-secondary xl:hidden">
              <Menu className="size-6" aria-hidden="true" />
              <span className="sr-only">{ui.nav.menu}</span>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-night text-night-foreground"
              >
                <div className="wrap flex h-16 shrink-0 items-center justify-between">
                  <Dialog.Title className="font-display text-2xl font-semibold">
                    {ui.nav.menu}
                  </Dialog.Title>
                  <Dialog.Close className="inline-flex size-11 items-center justify-center rounded hover:bg-night-foreground/10">
                    <X className="size-6" aria-hidden="true" />
                    <span className="sr-only">{ui.nav.close}</span>
                  </Dialog.Close>
                </div>
                <nav aria-label={ui.nav.main} className="wrap flex-1 py-6">
                  <ul className="space-y-1">
                    {[...links, { label: ui.nav.faq, page: "faq" as const }].map((l) => (
                      <li key={l.label}>
                        <LocLink
                          locale={locale}
                          page={l.page}
                          slug={"slug" in l ? l.slug : undefined}
                          onClick={() => setOpen(false)}
                          className="flex min-h-14 items-center border-b border-night-foreground/15 font-display text-3xl"
                        >
                          {l.label}
                        </LocLink>
                      </li>
                    ))}
                  </ul>
                  <LocLink
                    locale={locale}
                    page="book"
                    cta={{ action: "request", position: "mobile-menu" }}
                    onClick={() => setOpen(false)}
                    className="btn mt-8 w-full bg-rose text-foreground"
                  >
                    {ui.cta.request}
                  </LocLink>
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}

function Footer({ locale, paths, page }: { locale: Locale; paths: L; page: PageKey }) {
  const ui = UI_BY_LOCALE[locale];
  const link = "inline-flex min-h-9 items-center underline-offset-4 hover:underline";
  return (
    <footer className="no-print mt-24 bg-night text-night-foreground">
      <div className="wrap grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-3xl font-semibold">{SITE.name}</p>
          <p className="mt-3 max-w-xs text-sm text-night-foreground/80">{ui.footer.tagline}</p>
          <p className="mt-4 text-sm text-night-foreground/80">{ui.contact.legalPending}</p>
        </div>
        <nav aria-label={ui.footer.explore}>
          <h2 className="eyebrow text-rose">{ui.footer.explore}</h2>
          <ul className="mt-3 text-sm">
            <li>
              <LocLink locale={locale} page="tours" className={link}>
                {ui.nav.tours}
              </LocLink>
            </li>
            <li>
              <LocLink
                locale={locale}
                page="destination"
                slug={DEST_SLUGS.salinas[locale]}
                className={link}
              >
                {ui.family.salinas}
              </LocLink>
            </li>
            <li>
              <LocLink
                locale={locale}
                page="destination"
                slug={DEST_SLUGS.colca[locale]}
                className={link}
              >
                {ui.family.colca}
              </LocLink>
            </li>
            <li>
              <LocLink locale={locale} page="guides" className={link}>
                {ui.nav.guides}
              </LocLink>
            </li>
            <li>
              <LocLink locale={locale} page="gallery" className={link}>
                {ui.nav.gallery}
              </LocLink>
            </li>
            <li>
              <LocLink locale={locale} page="about" className={link}>
                {ui.nav.about}
              </LocLink>
            </li>
            <li>
              <LocLink locale={locale} page="reviews" className={link}>
                {ui.nav.reviews}
              </LocLink>
            </li>
            <li>
              <LocLink locale={locale} page="faq" className={link}>
                {ui.nav.faq}
              </LocLink>
            </li>
          </ul>
        </nav>
        <nav aria-label={ui.footer.legal}>
          <h2 className="eyebrow text-rose">{ui.footer.legal}</h2>
          <ul className="mt-3 text-sm">
            {LEGAL_IDS.map((id) => (
              <li key={id}>
                <LocLink
                  locale={locale}
                  page="legal"
                  slug={LEGAL_SLUGS[id][locale]}
                  className={link}
                >
                  {LEGAL_TITLES[id][locale]}
                </LocLink>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="eyebrow text-rose">{ui.footer.contact}</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                href={waLink(ui.wa.general)}
                className={link}
                onClick={() => track("whatsapp_click", { locale, origin: "footer" })}
              >
                <MessageCircle className="mr-2 size-4" aria-hidden="true" />
                WhatsApp {SITE.whatsappDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className={link}
                onClick={() => track("email_click", { locale, origin: "footer" })}
              >
                <Mail className="mr-2 size-4" aria-hidden="true" />
                {SITE.email}
              </a>
            </li>
            <li className="flex gap-2">
              <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />
              <span>
                {SITE.street}, {SITE.district}, {SITE.city}
                <br />
                {ui.contact.hoursValue}
              </span>
            </li>
          </ul>
          <ul className="mt-5 flex flex-wrap gap-x-4 text-sm" aria-label={ui.nav.language}>
            {LOCALES.map((l) => (
              <li key={l}>
                <Link
                  to={paths[l] as "/"}
                  lang={l}
                  hrefLang={l}
                  aria-current={l === locale ? "true" : undefined}
                  onClick={() => track("language_switch", { from: locale, to: l, page_type: page })}
                  className={`${link} ${l === locale ? "font-semibold text-rose" : ""}`}
                >
                  {LOCALE_NAMES[l]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-night-foreground/15">
        <p className="wrap py-5 text-xs text-night-foreground/75">
          © 2026 {SITE.name}. {ui.footer.rights}
        </p>
      </div>
    </footer>
  );
}

export function Layout({ locale, page, slugs, crumbs, waText, tourId, children }: Props) {
  const ui = UI_BY_LOCALE[locale];
  const paths = pagePaths(page, slugs);
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-night focus:px-4 focus:py-3 focus:text-night-foreground"
      >
        {ui.nav.skip}
      </a>
      <Header locale={locale} page={page} paths={paths} />
      {crumbs && crumbs.length > 0 ? (
        <nav aria-label={ui.nav.breadcrumb} className="wrap no-print pt-5">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
            <li>
              <LocLink
                locale={locale}
                page="home"
                className="inline-flex min-h-8 items-center hover:text-foreground hover:underline"
              >
                {ui.nav.home}
              </LocLink>
            </li>
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex min-w-0 items-center gap-1">
                <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
                {c.page && i < crumbs.length - 1 ? (
                  <LocLink
                    locale={locale}
                    page={c.page}
                    slug={c.slug}
                    className="inline-flex min-h-8 items-center hover:text-foreground hover:underline"
                  >
                    {c.label}
                  </LocLink>
                ) : (
                  <span aria-current="page" className="truncate text-foreground">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      ) : null}
      <main id="contenido" className="flex-1">
        {children}
      </main>
      <Footer locale={locale} paths={paths} page={page} />
      <a
        href={waLink(waText ?? ui.wa.general)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ui.wa.label}
        data-tour-id={tourId}
        onClick={() =>
          track("whatsapp_click", { tour_id: tourId ?? "", locale, origin: "floating" })
        }
        className="no-print fixed bottom-20 right-4 z-30 inline-flex size-14 items-center justify-center rounded-full bg-night text-night-foreground shadow-lg hover:bg-blue lg:bottom-6"
      >
        <MessageCircle className="size-6" aria-hidden="true" />
      </a>
    </div>
  );
}
