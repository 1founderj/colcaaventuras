import { describe, expect, it } from "vitest";

import { LEGAL_TITLES } from "@/content/legal-titles";
import { bookSearch, getContent, tourFaq } from "@/content/load";
import { pagePaths } from "@/content/seo";
import { GUIDES, href, LEGAL_SLUGS, waLink } from "@/content/site";
import { TOURS } from "@/content/tours";
import { GUIDE_IDS, LEGAL_IDS, LOCALES, TOUR_IDS } from "@/content/types";
import { UI_BY_LOCALE } from "@/content/ui";
import { bookingSchema, todayInArequipa } from "@/lib/leads";

describe("catalogue", () => {
  it("has the 8 documented tours with their prices and 5 provisional tours without price", () => {
    const prices = Object.fromEntries(TOUR_IDS.map((id) => [id, TOURS[id].pricePEN]));
    expect(prices).toMatchObject({
      "colca-full-day": 90,
      "colca-2d1n": 200,
      "colca-caminata": 135,
      "salinas-desayuno": 90,
      pillones: 80,
      chachani: 400,
      misti: 390,
      escalada: 120,
    });
    const provisional = TOUR_IDS.filter((id) => TOURS[id].status === "provisional");
    expect(provisional.sort()).toEqual([
      "colca-trek-2d1n",
      "colca-trek-3d2n",
      "rafting",
      "salinas-4x4",
      "sillar",
    ]);
    for (const id of provisional) expect(TOURS[id].pricePEN).toBeNull();
  });

  it("every language has a text for every itinerary stop and a unique slug", async () => {
    for (const locale of LOCALES) {
      const c = await getContent(locale);
      const slugs = new Set<string>();
      for (const id of TOUR_IDS) {
        expect(c.tours[id].stops, `${locale} ${id}`).toHaveLength(TOURS[id].stops.length);
        expect(c.tours[id].name.length).toBeGreaterThan(3);
        slugs.add(TOURS[id].slug[locale]);
      }
      expect(slugs.size).toBe(TOUR_IDS.length);
      expect(new Set(GUIDE_IDS.map((g) => GUIDES[g].slug[locale])).size).toBe(GUIDE_IDS.length);
      for (const id of LEGAL_IDS) expect(c.legal[id].title).toBe(LEGAL_TITLES[id][locale]);
      expect(c.faq).toHaveLength(14);
    }
  });

  it("every include, exclude and item to bring is translated in the four languages", () => {
    for (const locale of LOCALES) {
      const items = UI_BY_LOCALE[locale].items;
      for (const id of TOUR_IDS) {
        const t = TOURS[id];
        for (const k of [...t.includes, ...t.bring, ...t.excludes.map((e) => e.k)]) {
          expect(items[k], `${locale} ${k}`).toBeTruthy();
        }
      }
    }
  });
});

describe("localized URLs", () => {
  it("keeps Spanish at the root and prefixes the other languages", () => {
    expect(href("es", "tour", "laguna-de-salinas-4x4")).toBe("/tours/laguna-de-salinas-4x4");
    expect(href("fr", "tour", "lagune-de-salinas-4x4")).toBe("/fr/tours/lagune-de-salinas-4x4");
    expect(pagePaths("thanks")).toEqual({
      es: "/reservar/gracias",
      en: "/en/book/thank-you",
      fr: "/fr/reserver/merci",
      de: "/de/buchen/danke",
    });
    expect(pagePaths("legal", LEGAL_SLUGS.privacidad).de).toBe("/de/rechtliches/datenschutz");
  });
});

describe("booking rules", () => {
  it("builds the WhatsApp link without + or spaces and with the tour in the message", () => {
    const link = waLink(UI_BY_LOCALE.en.wa.enquiry("Colca Canyon Full Day"));
    expect(link.startsWith("https://wa.me/51971518033?text=")).toBe(true);
    expect(decodeURIComponent(link)).toContain('"Colca Canyon Full Day"');
  });

  it("lists what is paid separately in the tour FAQ", () => {
    const extra = tourFaq("es", "salinas-desayuno")[1]?.a ?? "";
    expect(extra).toContain("Desayuno");
    expect(extra).toContain("S/ 6");
  });

  it("requires consent and a valid email in a booking request", () => {
    const base = {
      kind: "booking",
      tourId: "misti",
      date: "2027-03-01",
      adults: 2,
      children: 0,
      childrenAges: "",
      pickup: "",
      guideLanguage: "en",
      name: "Laura Test",
      email: "laura@example.com",
      phone: "+1 555 0100",
      comments: "",
      consent: true,
      locale: "en",
      source: "",
      website: "",
    };
    expect(bookingSchema.safeParse(base).success).toBe(true);
    expect(bookingSchema.safeParse({ ...base, consent: false }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...base, email: "nope" }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...base, tourId: "unknown" }).success).toBe(false);
  });

  it("uses Arequipa's date (GMT-5) as the earliest bookable day", () => {
    expect(todayInArequipa(new Date("2027-01-02T03:00:00Z"))).toBe("2027-01-01");
  });

  it("ignores unexpected booking search params", () => {
    expect(bookSearch({ tour: "misti", adults: "3", x: 1 })).toEqual({ tour: "misti", adults: 3 });
  });
});
