import type { L, LegalId } from "./types";

// Footer labels; must match the titles in ./locale/* (checked in src/test/content.test.ts).
export const LEGAL_TITLES: Record<LegalId, L> = {
  terminos: {
    es: "Términos y condiciones",
    en: "Terms and conditions",
    fr: "Conditions générales",
    de: "Allgemeine Geschäftsbedingungen",
  },
  cancelacion: {
    es: "Cancelación y cambios",
    en: "Cancellation and changes",
    fr: "Annulation et modifications",
    de: "Stornierung und Änderungen",
  },
  privacidad: {
    es: "Política de privacidad",
    en: "Privacy policy",
    fr: "Politique de confidentialité",
    de: "Datenschutzerklärung",
  },
  cookies: {
    es: "Política de cookies",
    en: "Cookie policy",
    fr: "Politique de cookies",
    de: "Cookie-Richtlinie",
  },
  reclamaciones: {
    es: "Libro de Reclamaciones",
    en: "Complaints book",
    fr: "Livre de réclamations",
    de: "Beschwerdebuch",
  },
  accesibilidad: {
    es: "Declaración de accesibilidad",
    en: "Accessibility statement",
    fr: "Déclaration d'accessibilité",
    de: "Erklärung zur Barrierefreiheit",
  },
};
