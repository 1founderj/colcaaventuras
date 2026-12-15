import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

import { Layout } from "@/components/site/Layout";
import { LocLink } from "@/components/site/LocLink";
import { PageHead } from "@/components/site/parts";
import { fmtDate } from "@/content/format";
import type { BookSearch, loadBook, loadContact, loadThanks } from "@/content/load";
import { href, LEGAL_SLUGS, SITE, waLink } from "@/content/site";
import { TOURS } from "@/content/tours";
import { LOCALES, TOUR_IDS, type Locale, type TourId } from "@/content/types";
import { UI_BY_LOCALE } from "@/content/ui";
import { bookingSchema, contactSchema, todayInArequipa } from "@/lib/leads";
import { submitBooking, submitContact } from "@/lib/leads.functions";
import { track } from "@/lib/track";

type D<T extends (...args: never[]) => unknown> = Awaited<ReturnType<T>>;
type Errors = Record<string, string>;

const inputClass =
  "mt-1.5 min-h-12 w-full rounded border border-input bg-card px-3 py-2 aria-[invalid=true]:border-destructive";
const isTour = (v: string | undefined): v is TourId => TOUR_IDS.some((t) => t === v);
const WA_STORE = "ca-last-request";

function Field({
  id,
  label,
  error,
  hint,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  hint?: string;
  optional?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[0.9375rem] font-medium">
        {label}
        {optional ? <span className="font-normal text-muted-foreground"> ({optional})</span> : null}
      </label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted-foreground">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function ErrorSummary({
  errors,
  labels,
  title,
  refEl,
}: {
  errors: Errors;
  labels: Record<string, string>;
  title: string;
  refEl: React.RefObject<HTMLDivElement | null>;
}) {
  const keys = Object.keys(errors);
  if (!keys.length) return null;
  return (
    <div
      ref={refEl}
      tabIndex={-1}
      role="alert"
      className="rounded-lg border-2 border-destructive bg-card p-4"
    >
      <p className="font-semibold">{title}</p>
      <ul className="mt-2 list-disc pl-5">
        {keys.map((k) => (
          <li key={k}>
            <a href={`#f-${k}`} className="link">
              {labels[k] ?? k}: {errors[k]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

const a11y = (id: string, errors: Errors, hint?: boolean) => ({
  id: `f-${id}`,
  name: id,
  "aria-invalid": errors[id] ? true : undefined,
  "aria-describedby":
    [errors[id] ? `f-${id}-error` : "", hint ? `f-${id}-hint` : ""].join(" ").trim() || undefined,
});

export function BookView({ data, search }: { data: D<typeof loadBook>; search: BookSearch }) {
  const { locale } = data;
  const ui = UI_BY_LOCALE[locale];
  const navigate = useNavigate();
  const send = useServerFn(submitBooking);
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const initialTour = isTour(search.tour) ? search.tour : "salinas-desayuno";
  const [tourId, setTourId] = useState<TourId>(initialTour);
  const enquiry = TOURS[tourId].status === "provisional";
  const mutation = useMutation({ mutationFn: send });

  const labels: Record<string, string> = {
    date: ui.form.date,
    name: ui.form.name,
    email: ui.form.email,
    phone: ui.form.phone,
    consent: ui.form.privacy,
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mutation.isPending) return;
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const next: Errors = {};
    const date = get("date");
    if (!date) next["date"] = ui.form.required;
    else if (date < todayInArequipa()) next["date"] = ui.form.dateInvalid;
    if (get("name").length < 2) next["name"] = ui.form.required;
    if (!get("email")) next["email"] = ui.form.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) next["email"] = ui.form.emailInvalid;
    if (get("phone").length < 6) next["phone"] = ui.form.required;
    if (fd.get("consent") !== "on") next["consent"] = ui.form.consentRequired;
    setErrors(next);
    setFailed(false);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    const guideLanguage = LOCALES.find((l) => l === get("guideLanguage")) ?? locale;
    const parsed = bookingSchema.safeParse({
      kind: enquiry ? "enquiry" : "booking",
      tourId,
      date,
      adults: Number(get("adults")) || 1,
      children: Number(get("children")) || 0,
      childrenAges: get("childrenAges"),
      pickup: get("pickup"),
      guideLanguage,
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      comments: get("comments"),
      consent: true,
      locale,
      source: document.referrer.slice(0, 200),
      website: get("website"),
    });
    if (!parsed.success) {
      setFailed(true);
      return;
    }
    const input = parsed.data;
    track("booking_submit", { tour_id: tourId, locale, passengers: input.adults + input.children });
    try {
      const res = await mutation.mutateAsync({ data: input });
      if (!res.ok || !res.ref) {
        setFailed(true);
        return;
      }
      track("booking_success", { tour_id: tourId, locale });
      const tourName = data.tours.find((t) => t.id === tourId)?.name ?? tourId;
      try {
        sessionStorage.setItem(
          WA_STORE,
          ui.wa.booking({
            tour: tourName,
            date: fmtDate(locale, input.date),
            people: String(input.adults + input.children),
            hotel: input.pickup || "-",
            lang: ui.form.langOptions[input.guideLanguage],
            name: input.name,
          }),
        );
      } catch {
        // Private mode: the thank-you page falls back to a shorter message.
      }
      await navigate({
        to: href(locale, "thanks") as "/",
        search: {
          ref: res.ref,
          tour: tourId,
          date: input.date,
          people: input.adults + input.children,
        } as never,
      });
    } catch {
      setFailed(true);
    }
  }

  return (
    <Layout
      locale={locale}
      page="book"
      tourId={tourId}
      crumbs={[{ label: enquiry ? ui.form.titleEnquiry : ui.form.title }]}
    >
      <PageHead title={enquiry ? ui.form.titleEnquiry : ui.form.title} intro={ui.form.intro} />
      <div className="wrap max-w-3xl">
        <p className="rounded-lg border border-terra bg-sand p-4">{ui.form.notice}</p>
        <form noValidate onSubmit={onSubmit} className="mt-8 space-y-6">
          <ErrorSummary
            errors={errors}
            labels={labels}
            title={ui.form.errorSummary}
            refEl={summaryRef}
          />
          {failed ? (
            <div role="alert" className="rounded-lg border-2 border-destructive bg-card p-4">
              <p>{ui.form.serverError}</p>
              <p className="mt-2">
                <a className="link" href={waLink(ui.wa.general)}>
                  WhatsApp {SITE.whatsappDisplay}
                </a>{" "}
                ·{" "}
                <a className="link" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
              </p>
            </div>
          ) : null}
          <Field id="f-tour" label={ui.form.tour}>
            <select
              id="f-tour"
              name="tour"
              value={tourId}
              onChange={(e) => isTour(e.target.value) && setTourId(e.target.value)}
              className={inputClass}
            >
              {data.tours.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </Field>
          <div className="grid gap-6 sm:grid-cols-3">
            <Field id="f-date" label={ui.form.date} error={errors["date"]}>
              <input
                type="date"
                min={todayInArequipa()}
                defaultValue={search.date ?? ""}
                required
                {...a11y("date", errors)}
                className={inputClass}
              />
            </Field>
            <Field id="f-adults" label={ui.form.adults}>
              <input
                type="number"
                min={1}
                max={40}
                defaultValue={search.adults ?? 2}
                inputMode="numeric"
                {...a11y("adults", errors)}
                className={inputClass}
              />
            </Field>
            <Field id="f-children" label={ui.form.children}>
              <input
                type="number"
                min={0}
                max={40}
                defaultValue={0}
                inputMode="numeric"
                {...a11y("children", errors)}
                className={inputClass}
              />
            </Field>
          </div>
          <Field id="f-childrenAges" label={ui.form.childrenAges} optional={ui.form.optional}>
            <input type="text" {...a11y("childrenAges", errors)} className={inputClass} />
          </Field>
          <Field id="f-pickup" label={ui.form.hotel} optional={ui.form.optional}>
            <input
              type="text"
              autoComplete="off"
              {...a11y("pickup", errors)}
              className={inputClass}
            />
          </Field>
          <Field id="f-guideLanguage" label={ui.form.guideLang} hint={ui.form.guideLangHint}>
            <select
              defaultValue={locale}
              {...a11y("guideLanguage", errors, true)}
              className={inputClass}
            >
              {LOCALES.map((l) => (
                <option key={l} value={l}>
                  {ui.form.langOptions[l]}
                </option>
              ))}
            </select>
          </Field>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="f-name" label={ui.form.name} error={errors["name"]}>
              <input
                type="text"
                autoComplete="name"
                required
                {...a11y("name", errors)}
                className={inputClass}
              />
            </Field>
            <Field id="f-email" label={ui.form.email} error={errors["email"]}>
              <input
                type="email"
                autoComplete="email"
                required
                {...a11y("email", errors)}
                className={inputClass}
              />
            </Field>
          </div>
          <Field id="f-phone" label={ui.form.phone} error={errors["phone"]}>
            <input
              type="tel"
              autoComplete="tel"
              required
              {...a11y("phone", errors)}
              className={inputClass}
            />
          </Field>
          <Field id="f-comments" label={ui.form.comments} optional={ui.form.optional}>
            <textarea rows={4} {...a11y("comments", errors)} className={inputClass} />
          </Field>
          <div className="hidden" aria-hidden="true">
            <label htmlFor="f-website">{ui.form.honeypot}</label>
            <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <div>
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <input
                type="checkbox"
                {...a11y("consent", errors)}
                className="mt-1 size-6 accent-primary"
              />
              <label htmlFor="f-consent">
                {ui.form.consent}{" "}
                <LocLink
                  locale={locale}
                  page="legal"
                  slug={LEGAL_SLUGS.privacidad[locale]}
                  className="link"
                >
                  {ui.form.privacy}
                </LocLink>
              </label>
            </div>
            {errors["consent"] ? (
              <p id="f-consent-error" className="mt-1.5 text-sm font-medium text-destructive">
                {errors["consent"]}
              </p>
            ) : null}
          </div>
          <button
            type="submit"
            disabled={mutation.isPending}
            data-tour-id={tourId}
            data-cta-action="send"
            data-cta-position="form"
            className="btn btn-primary w-full disabled:opacity-60 sm:w-auto"
          >
            {mutation.isPending ? ui.cta.sending : ui.cta.send}
          </button>
        </form>
      </div>
    </Layout>
  );
}

export function ThanksView({ data, search }: { data: D<typeof loadThanks>; search: BookSearch }) {
  const { locale } = data;
  const ui = UI_BY_LOCALE[locale];
  const tourName = data.tours.find((t) => t.id === search.tour)?.name;
  const [waText, setWaText] = useState(tourName ? ui.wa.enquiry(tourName) : ui.wa.general);
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(WA_STORE);
      if (stored) setWaText(stored);
    } catch {
      // keep the short message
    }
  }, []);
  return (
    <Layout
      locale={locale}
      page="thanks"
      waText={waText}
      {...(search.tour ? { tourId: search.tour } : {})}
    >
      <PageHead title={ui.thanks.h1} intro={ui.thanks.text} />
      <div className="wrap max-w-3xl">
        {search.ref ? (
          <section className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-3xl">{ui.thanks.summary}</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-muted-foreground">{ui.thanks.ref}</dt>
                <dd className="font-semibold">{search.ref}</dd>
              </div>
              {tourName ? (
                <div>
                  <dt className="text-sm text-muted-foreground">{ui.form.tour}</dt>
                  <dd className="font-semibold">{tourName}</dd>
                </div>
              ) : null}
              {search.date ? (
                <div>
                  <dt className="text-sm text-muted-foreground">{ui.form.date}</dt>
                  <dd className="font-semibold">{fmtDate(locale, search.date)}</dd>
                </div>
              ) : null}
              {search.people ? (
                <div>
                  <dt className="text-sm text-muted-foreground">{ui.thanks.people}</dt>
                  <dd className="font-semibold">{search.people}</dd>
                </div>
              ) : null}
            </dl>
          </section>
        ) : null}
        <p className="mt-6">{ui.form.notice}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={waLink(waText)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track("whatsapp_click", { tour_id: search.tour ?? "", locale, origin: "thanks" })
            }
            className="btn btn-primary"
          >
            {ui.cta.whatsapp}
          </a>
          <LocLink locale={locale} page="home" className="btn btn-outline text-night">
            {ui.cta.backHome}
          </LocLink>
        </div>
      </div>
    </Layout>
  );
}

export function ContactView({ data }: { data: D<typeof loadContact> }) {
  const { locale } = data;
  const ui = UI_BY_LOCALE[locale];
  const send = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: send });
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sent" | "failed">("idle");
  const summaryRef = useRef<HTMLDivElement>(null);
  const labels: Record<string, string> = {
    name: ui.form.name,
    email: ui.form.email,
    message: ui.contact.message,
    consent: ui.form.privacy,
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mutation.isPending) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const next: Errors = {};
    if (get("name").length < 2) next["name"] = ui.form.required;
    if (!get("email")) next["email"] = ui.form.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) next["email"] = ui.form.emailInvalid;
    if (get("message").length < 5) next["message"] = ui.form.required;
    if (fd.get("consent") !== "on") next["consent"] = ui.form.consentRequired;
    setErrors(next);
    setState("idle");
    if (Object.keys(next).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    const parsed = contactSchema.safeParse({
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      tourId: get("tourId"),
      message: get("message"),
      consent: true,
      locale,
      website: get("website"),
    });
    if (!parsed.success) {
      setState("failed");
      return;
    }
    try {
      const res = await mutation.mutateAsync({ data: parsed.data });
      if (res.ok) form.reset();
      setState(res.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  }

  return (
    <Layout locale={locale} page="contact" crumbs={[{ label: ui.nav.contact }]}>
      <PageHead title={ui.contact.h1} intro={ui.contact.intro} />
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div>
          <dl className="space-y-6">
            <div>
              <dt className="eyebrow text-terra-deep">{ui.contact.whatsapp}</dt>
              <dd className="mt-1">
                <a
                  href={waLink(ui.wa.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link text-xl"
                  onClick={() => track("whatsapp_click", { locale, origin: "contact" })}
                >
                  {SITE.whatsappDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-terra-deep">{ui.contact.email}</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${SITE.email}`}
                  className="link text-xl"
                  onClick={() => track("email_click", { locale, origin: "contact" })}
                >
                  {SITE.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-terra-deep">{ui.contact.address}</dt>
              <dd className="mt-1 text-lg">
                {SITE.street}, {SITE.district}, {SITE.city}
                <br />
                <span className="text-base text-muted-foreground">{ui.contact.addressNote}</span>
                <br />
                <a
                  href={SITE.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link inline-flex min-h-9 items-center text-base"
                >
                  {ui.contact.map}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-terra-deep">{ui.contact.hours}</dt>
              <dd className="mt-1 text-lg">{ui.contact.hoursValue}</dd>
            </div>
          </dl>
          <p className="mt-8 text-sm text-muted-foreground">{ui.contact.legalPending}</p>
          <LocLink
            locale={locale}
            page="faq"
            className="link mt-3 inline-flex min-h-9 items-center"
          >
            {ui.nav.faq}
          </LocLink>
        </div>
        <div>
          <h2 className="text-4xl">{ui.contact.formTitle}</h2>
          <form noValidate onSubmit={onSubmit} className="mt-6 space-y-6">
            <ErrorSummary
              errors={errors}
              labels={labels}
              title={ui.form.errorSummary}
              refEl={summaryRef}
            />
            {state === "sent" ? (
              <p
                role="status"
                className="rounded-lg border border-night bg-secondary p-4 font-medium"
              >
                {ui.contact.sent}
              </p>
            ) : null}
            {state === "failed" ? (
              <p role="alert" className="rounded-lg border-2 border-destructive bg-card p-4">
                {ui.form.serverError}
              </p>
            ) : null}
            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="f-name" label={ui.form.name} error={errors["name"]}>
                <input
                  type="text"
                  autoComplete="name"
                  required
                  {...a11y("name", errors)}
                  className={inputClass}
                />
              </Field>
              <Field id="f-email" label={ui.form.email} error={errors["email"]}>
                <input
                  type="email"
                  autoComplete="email"
                  required
                  {...a11y("email", errors)}
                  className={inputClass}
                />
              </Field>
            </div>
            <Field id="f-phone" label={ui.form.phone} optional={ui.form.optional}>
              <input
                type="tel"
                autoComplete="tel"
                {...a11y("phone", errors)}
                className={inputClass}
              />
            </Field>
            <Field id="f-tourId" label={ui.contact.tourOptional}>
              <select defaultValue="" {...a11y("tourId", errors)} className={inputClass}>
                <option value="">{ui.contact.none}</option>
                {data.tours.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field id="f-message" label={ui.contact.message} error={errors["message"]}>
              <textarea rows={5} required {...a11y("message", errors)} className={inputClass} />
            </Field>
            <div className="hidden" aria-hidden="true">
              <label htmlFor="c-website">{ui.form.honeypot}</label>
              <input id="c-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <div>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                <input
                  type="checkbox"
                  {...a11y("consent", errors)}
                  className="mt-1 size-6 accent-primary"
                />
                <label htmlFor="f-consent">
                  {ui.form.consent}{" "}
                  <LocLink
                    locale={locale}
                    page="legal"
                    slug={LEGAL_SLUGS.privacidad[locale]}
                    className="link"
                  >
                    {ui.form.privacy}
                  </LocLink>
                </label>
              </div>
              {errors["consent"] ? (
                <p id="f-consent-error" className="mt-1.5 text-sm font-medium text-destructive">
                  {errors["consent"]}
                </p>
              ) : null}
            </div>
            <button
              type="submit"
              disabled={mutation.isPending}
              className="btn btn-primary disabled:opacity-60"
            >
              {mutation.isPending ? ui.cta.sending : ui.cta.sendMessage}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}
