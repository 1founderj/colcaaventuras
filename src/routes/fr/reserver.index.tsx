import { createFileRoute } from "@tanstack/react-router";

import { bookSearch, loadBook } from "@/content/load";
import { headFor } from "@/content/seo";
import { BookView } from "@/views/FormViews";
import { NotFoundView, RouteError } from "@/views/system";

// Generated from the localized path table in src/content/site.ts (see AGENTS.md).
export const Route = createFileRoute("/fr/reserver/")({
  validateSearch: bookSearch,
  loader: () => loadBook("fr"),
  head: ({ loaderData }) => headFor(loaderData?.seo),
  component: Page,
  errorComponent: RouteError,
  notFoundComponent: () => <NotFoundView locale="fr" />,
});

function Page() {
  return <BookView data={Route.useLoaderData()} search={Route.useSearch()} />;
}
