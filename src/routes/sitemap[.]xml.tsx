import { createFileRoute } from "@tanstack/react-router";

import { abs, pagePaths } from "@/content/seo";
import { DEST_SLUGS, GUIDES, LEGAL_SLUGS, LOCALE_TAGS, type PageKey, SITE } from "@/content/site";
import { TOURS } from "@/content/tours";
import { LOCALES, type L } from "@/content/types";

// Every indexable page in the four languages, with reciprocal hreflang alternates.
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const entries: { page: PageKey; slugs?: L }[] = [
          ...(
            ["home", "tours", "guides", "gallery", "about", "reviews", "faq", "contact"] as const
          ).map((page) => ({ page })),
          ...Object.values(TOURS).map((t) => ({ page: "tour" as const, slugs: t.slug })),
          ...Object.values(DEST_SLUGS).map((slugs) => ({ page: "destination" as const, slugs })),
          ...Object.values(GUIDES).map((g) => ({ page: "guide" as const, slugs: g.slug })),
          ...Object.values(LEGAL_SLUGS).map((slugs) => ({ page: "legal" as const, slugs })),
        ];
        const urls = entries.flatMap((e) => {
          const paths = pagePaths(e.page, e.slugs);
          const alternates = [
            ...LOCALES.map(
              (l) =>
                `    <xhtml:link rel="alternate" hreflang="${LOCALE_TAGS[l]}" href="${abs(paths[l])}"/>`,
            ),
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(paths.es)}"/>`,
          ].join("\n");
          return LOCALES.map(
            (l) =>
              `  <url>\n    <loc>${abs(paths[l])}</loc>\n    <lastmod>${SITE.verified}</lastmod>\n${alternates}\n  </url>`,
          );
        });
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
