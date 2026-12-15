export const LOCALES = ["es", "en", "fr", "de"] as const;
export type Locale = (typeof LOCALES)[number];
export type L<T = string> = Record<Locale, T>;

export const TOUR_IDS = [
  "salinas-4x4",
  "salinas-desayuno",
  "colca-full-day",
  "colca-caminata",
  "colca-2d1n",
  "colca-trek-2d1n",
  "colca-trek-3d2n",
  "chachani",
  "misti",
  "escalada",
  "pillones",
  "sillar",
  "rafting",
] as const;
export type TourId = (typeof TOUR_IDS)[number];

export const GUIDE_IDS = [
  "salinas-guia",
  "flamencos",
  "mal-de-altura",
  "salinas-duracion",
  "colca-dias",
  "sillar-guia",
  "que-llevar",
  "salinas-o-colca",
] as const;
export type GuideId = (typeof GUIDE_IDS)[number];

export const DEST_IDS = ["salinas", "colca"] as const;
export type DestId = (typeof DEST_IDS)[number];

export const LEGAL_IDS = [
  "terminos",
  "cancelacion",
  "privacidad",
  "cookies",
  "reclamaciones",
  "accesibilidad",
] as const;
export type LegalId = (typeof LEGAL_IDS)[number];

export type Family = "salinas" | "colca" | "arequipa";
export type StopType = "transfer" | "stop" | "hike" | "meal" | "camp" | "return";
export type Stop = {
  day?: number;
  time?: string;
  place: string;
  alt?: number;
  type: StopType;
  dur?: string;
};
export type Photo =
  | "salinas-hero"
  | "salinas-breakfast"
  | "salinas-flamingos"
  | "salinas-volcanoes"
  | "salinas-dry"
  | "colca-condor"
  | "colca-terraces"
  | "colca-hike"
  | "colca-yanque"
  | "colca-oasis"
  | "chachani"
  | "misti"
  | "rock-climbing"
  | "pillones"
  | "puruna"
  | "sillar"
  | "rafting";

export type Tour = {
  id: TourId;
  family: Family;
  slug: L;
  photos: Photo[];
  status: "confirmed" | "provisional";
  pricePEN: number | null;
  dur: "half" | "full" | "2d" | "3d";
  depart: string | null;
  back: string | null;
  maxAlt: number | null;
  difficulty: "easy" | "moderate" | "hard" | null;
  groupMax: number | null;
  guideLangs: ("es" | "en")[] | null;
  hike: string | null;
  stops: Stop[];
  includes: string[];
  excludes: { k: string; price?: number }[];
  bring: string[];
  related: TourId[];
};

export type QA = { q: string; a: string };
export type Section = { h: string; p: string };
export type TourText = { name: string; summary: string; highlights: string[]; stops: string[] };
export type StaticPage =
  | "home"
  | "tours"
  | "guides"
  | "gallery"
  | "about"
  | "reviews"
  | "faq"
  | "contact"
  | "book"
  | "thanks";

export type LocaleContent = {
  meta: Record<StaticPage, { title: string; description: string }>;
  tours: Record<TourId, TourText>;
  salinas: {
    intro: string;
    moments: { title: string; text: string }[];
    rainy: string;
    dry: string;
  };
  destinations: Record<
    DestId,
    { name: string; title: string; intro: string; sections: Section[]; faq: QA[] }
  >;
  guides: Record<GuideId, { title: string; summary: string; sections: Section[] }>;
  faq: { cat: string; q: string; a: string }[];
  legal: Record<LegalId, { title: string; paras: string[] }>;
  about: { intro: string; sections: Section[] };
};
