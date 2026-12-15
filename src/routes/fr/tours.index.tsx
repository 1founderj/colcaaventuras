import { createFileRoute } from "@tanstack/react-router";

import { loadTours, toursSearch } from "@/content/load";
import { headFor } from "@/content/seo";
import { ToursView } from "@/views/ToursView";
import { NotFoundView, RouteError } from "@/views/system";

// Generated from the localized path table in src/content/site.ts (see AGENTS.md).
export const Route = createFileRoute("/fr/tours/")({
  validateSearch: toursSearch,
  loader: () => loadTours("fr"),
  head: ({ loaderData }) => headFor(loaderData?.seo),
  component: Page,
  errorComponent: RouteError,
  notFoundComponent: () => <NotFoundView locale="fr" />,
});

function Page() {
  return <ToursView data={Route.useLoaderData()} search={Route.useSearch()} />;
}
