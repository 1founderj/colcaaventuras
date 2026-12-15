import { LOCALE_TAGS } from "./site";
import type { Locale } from "./types";

export function fmtNumber(locale: Locale, n: number): string {
  // Spanish groups thousands with a dot (4.300 m); plain "es" skips grouping for 4 digits.
  const tag = locale === "es" ? "de" : LOCALE_TAGS[locale];
  return new Intl.NumberFormat(tag).format(n);
}
export function fmtAlt(locale: Locale, n: number): string {
  return `${fmtNumber(locale, n)} m`;
}
export function fmtPrice(n: number): string {
  return `S/ ${n}`;
}
export function fmtDate(locale: Locale, iso: string): string {
  const date = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(LOCALE_TAGS[locale], {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(date);
}
