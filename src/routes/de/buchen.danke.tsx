import { createFileRoute } from "@tanstack/react-router";

import { bookSearch, loadThanks } from "@/content/load";
import { headFor } from "@/content/seo";
import { ThanksView } from "@/views/FormViews";
import { NotFoundView, RouteError } from "@/views/system";

// Generated from the localized path table in src/content/site.ts (see AGENTS.md).
export const Route = createFileRoute("/de/buchen/danke")({
  validateSearch: bookSearch,
  loader: () => loadThanks("de"),
  head: ({ loaderData }) => headFor(loaderData?.seo),
  component: Page,
  errorComponent: RouteError,
  notFoundComponent: () => <NotFoundView locale="de" />,
});

function Page() {
  return <ThanksView data={Route.useLoaderData()} search={Route.useSearch()} />;
}
