import { createFileRoute } from "@tanstack/react-router";

import { loadTour } from "@/content/load";
import { headFor } from "@/content/seo";
import { TourView } from "@/views/TourView";
import { NotFoundView, RouteError } from "@/views/system";

// Generated from the localized path table in src/content/site.ts (see AGENTS.md).
export const Route = createFileRoute("/fr/tours/$slug")({
  loader: ({ params }) => loadTour("fr", params.slug),
  head: ({ loaderData }) => headFor(loaderData?.seo),
  component: Page,
  errorComponent: RouteError,
  notFoundComponent: () => <NotFoundView locale="fr" />,
});

function Page() {
  return <TourView data={Route.useLoaderData()} />;
}
