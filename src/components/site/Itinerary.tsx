import { Bus, Footprints, Home, MapPin, Tent, Utensils } from "lucide-react";

import { fmtAlt } from "@/content/format";
import type { Locale, Stop, StopType } from "@/content/types";
import { UI_BY_LOCALE } from "@/content/ui";

const ICONS: Record<StopType, typeof Bus> = {
  transfer: Bus,
  stop: MapPin,
  hike: Footprints,
  meal: Utensils,
  camp: Tent,
  return: Home,
};

// Itinerary semantics from docs/PRD.md §7.3: ordered list, hours only inside <time>,
// place and altitude outside it, stop type shown with icon + label (not colour alone).
export function Itinerary({
  stops,
  texts,
  locale,
  limit,
}: {
  stops: Stop[];
  texts: string[];
  locale: Locale;
  limit?: number;
}) {
  const ui = UI_BY_LOCALE[locale];
  const shown = limit ? stops.slice(0, limit) : stops;
  let lastDay = 0;
  return (
    <ol className="space-y-0">
      {shown.map((s, i) => {
        const Icon = ICONS[s.type];
        const dayHeading = s.day && s.day !== lastDay ? s.day : null;
        if (s.day) lastDay = s.day;
        const clock = s.time?.replace("~", "").slice(0, 5);
        return (
          <li
            key={`${s.place}-${i}`}
            className="grid grid-cols-[4.75rem_minmax(0,1fr)] gap-x-4 border-t border-border py-5 sm:grid-cols-[6.5rem_minmax(0,1fr)]"
          >
            {dayHeading ? (
              <p className="eyebrow col-span-2 mb-4 text-terra-deep">
                {ui.label.day} {dayHeading}
              </p>
            ) : null}
            <div className="font-display text-2xl font-semibold leading-tight text-night sm:text-[1.7rem]">
              {s.time && clock ? (
                <time dateTime={clock}>{s.time}</time>
              ) : (
                <span className="font-sans text-sm font-medium text-muted-foreground">
                  {ui.label.stopN(i + 1)}
                </span>
              )}
            </div>
            <div className="min-w-0">
              <p className="font-semibold">
                {s.place}
                {s.alt ? (
                  <span className="ml-2 font-normal text-muted-foreground">
                    · {fmtAlt(locale, s.alt)}
                  </span>
                ) : null}
              </p>
              <p className="mt-1 text-muted-foreground">{texts[i]}</p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-terra-deep">
                <Icon className="size-4" aria-hidden="true" />
                {ui.stopType[s.type]}
                {s.dur ? <span className="text-muted-foreground">· {s.dur}</span> : null}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
