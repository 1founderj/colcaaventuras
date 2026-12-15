import type { Photo } from "./types";

// All current photos are illustrative (generated) until the agency supplies its own.
// The original files live in `public/photos/` so the site works locally without the
// Lovable asset proxy; the `.asset.json` manifests remain the Lovable originals.
export const PHOTOS: Record<Photo, { url: string; family: "salinas" | "colca" | "arequipa" }> = {
  "salinas-hero": { url: "/photos/colca-aventuras-salinas-hero.jpg", family: "salinas" },
  "salinas-breakfast": {
    url: "/photos/colca-aventuras-salinas-breakfast.jpg",
    family: "salinas",
  },
  "salinas-flamingos": {
    url: "/photos/colca-aventuras-salinas-flamingos.jpg",
    family: "salinas",
  },
  "salinas-volcanoes": {
    url: "/photos/colca-aventuras-salinas-volcanoes.jpg",
    family: "salinas",
  },
  "salinas-dry": { url: "/photos/colca-aventuras-salinas-dry.jpg", family: "salinas" },
  "colca-condor": { url: "/photos/colca-aventuras-colca-condor.jpg", family: "colca" },
  "colca-terraces": { url: "/photos/colca-aventuras-colca-terraces.jpg", family: "colca" },
  "colca-hike": { url: "/photos/colca-aventuras-colca-hike.jpg", family: "colca" },
  "colca-yanque": { url: "/photos/colca-aventuras-colca-yanque.jpg", family: "colca" },
  "colca-oasis": { url: "/photos/colca-aventuras-colca-oasis.jpg", family: "colca" },
  chachani: { url: "/photos/colca-aventuras-chachani.jpg", family: "arequipa" },
  misti: { url: "/photos/colca-aventuras-misti.jpg", family: "arequipa" },
  "rock-climbing": { url: "/photos/colca-aventuras-rock-climbing.jpg", family: "arequipa" },
  pillones: { url: "/photos/colca-aventuras-pillones.jpg", family: "arequipa" },
  puruna: { url: "/photos/colca-aventuras-puruna.jpg", family: "arequipa" },
  sillar: { url: "/photos/colca-aventuras-sillar.jpg", family: "arequipa" },
  rafting: { url: "/photos/colca-aventuras-rafting.jpg", family: "arequipa" },
};
export const PHOTO_KEYS = Object.keys(PHOTOS) as Photo[];
