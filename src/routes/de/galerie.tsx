import { createFileRoute } from "@tanstack/react-router";

import { loadSimple } from "@/content/load";
import { headFor } from "@/content/seo";
import { GalleryView } from "@/views/ContentViews";
import { NotFoundView, RouteError } from "@/views/system";

// Generated from the localized path table in src/content/site.ts (see AGENTS.md).
export const Route = createFileRoute("/de/galerie")({
  loader: () => loadSimple("de", "gallery"),
  head: ({ loaderData }) => headFor(loaderData?.seo),
  component: Page,
  errorComponent: RouteError,
  notFoundComponent: () => <NotFoundView locale="de" />,
});

function Page() {
  return <GalleryView data={Route.useLoaderData()} />;
}
