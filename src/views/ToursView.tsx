import { Layout } from "@/components/site/Layout";
import { LocLink } from "@/components/site/LocLink";
import { PageHead, TourGrid } from "@/components/site/parts";
import type { loadTours, ToursSearch } from "@/content/load";
import { TOURS } from "@/content/tours";
import { UI_BY_LOCALE } from "@/content/ui";

export function ToursView({
  data,
  search,
}: {
  data: Awaited<ReturnType<typeof loadTours>>;
  search: ToursSearch;
}) {
  const { locale } = data;
  const ui = UI_BY_LOCALE[locale];
  const cards = data.tours.filter((c) => {
    const t = TOURS[c.id];
    if (search.f && t.family !== search.f) return false;
    if (search.d === "short" && (t.dur === "2d" || t.dur === "3d")) return false;
    if (search.d === "long" && (t.dur === "half" || t.dur === "full")) return false;
    return true;
  });
  const chip = (active: boolean) =>
    `inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium ${
      active
        ? "border-night bg-night text-night-foreground"
        : "border-border bg-card hover:bg-secondary"
    }`;
  const withParams = (next: ToursSearch) => {
    const out: Record<string, string> = {};
    if (next.f) out["f"] = next.f;
    if (next.d) out["d"] = next.d;
    return out;
  };
  const families = [
    { v: undefined, label: ui.tours.all },
    { v: "salinas", label: ui.family.salinas },
    { v: "colca", label: ui.family.colca },
    { v: "arequipa", label: ui.family.arequipa },
  ] as const;
  const durations = [
    { v: undefined, label: ui.tours.all },
    { v: "short", label: ui.tours.durShort },
    { v: "long", label: ui.tours.durLong },
  ] as const;
  return (
    <Layout locale={locale} page="tours" crumbs={[{ label: ui.nav.tours }]}>
      <PageHead title={ui.tours.h1} intro={ui.tours.intro} />
      <div className="wrap">
        <div className="space-y-4 border-y border-border py-5">
          <div className="grid gap-2 sm:grid-cols-[7rem_minmax(0,1fr)] sm:items-center">
            <p className="text-sm font-semibold" id="filter-family">
              {ui.tours.filterFamily}
            </p>
            <ul className="flex flex-wrap gap-2" aria-labelledby="filter-family">
              {families.map((f) => (
                <li key={f.label}>
                  <LocLink
                    locale={locale}
                    page="tours"
                    search={withParams({
                      ...(f.v ? { f: f.v } : {}),
                      ...(search.d ? { d: search.d } : {}),
                    })}
                    aria-current={search.f === f.v ? "true" : undefined}
                    className={chip(search.f === f.v)}
                  >
                    {f.label}
                  </LocLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-2 sm:grid-cols-[7rem_minmax(0,1fr)] sm:items-center">
            <p className="text-sm font-semibold" id="filter-dur">
              {ui.tours.filterDur}
            </p>
            <ul className="flex flex-wrap gap-2" aria-labelledby="filter-dur">
              {durations.map((d) => (
                <li key={d.label}>
                  <LocLink
                    locale={locale}
                    page="tours"
                    search={withParams({
                      ...(search.f ? { f: search.f } : {}),
                      ...(d.v ? { d: d.v } : {}),
                    })}
                    aria-current={search.d === d.v ? "true" : undefined}
                    className={chip(search.d === d.v)}
                  >
                    {d.label}
                  </LocLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          {ui.tours.count(cards.length)}
        </p>
        <div className="mt-4">
          {cards.length ? (
            <TourGrid cards={cards} locale={locale} position="tours-list" />
          ) : (
            <p className="py-10 text-lg">{ui.tours.empty}</p>
          )}
        </div>
        <p className="mt-8 max-w-3xl text-sm text-muted-foreground">{ui.section.priceNote}</p>
      </div>
    </Layout>
  );
}
