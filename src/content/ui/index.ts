import type { Locale } from "../types";
import { de } from "./de";
import { en } from "./en";
import { es, type UI } from "./es";
import { fr } from "./fr";

export const UI_BY_LOCALE: Record<Locale, UI> = { es, en, fr, de };
export type { UI };
