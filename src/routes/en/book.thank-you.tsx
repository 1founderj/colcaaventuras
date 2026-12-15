import { createFileRoute } from "@tanstack/react-router";

import { bookSearch, loadThanks } from "@/content/load";
import { headFor } from "@/content/seo";
import { ThanksView } from "@/views/FormViews";
import { NotFoundView, RouteError } from "@/views/system";

// Generated from the localized path table in src/content/site.ts (see AGENTS.md).
export const Route = createFileRoute("/en/book/thank-you")({
  validateSearch: bookSearch,
  loader: () => loadThanks("en"),
  head: ({ loaderData }) => headFor(loaderData?.seo),
  component: Page,
  errorComponent: RouteError,
  notFoundComponent: () => <NotFoundView locale="en" />,
});

function Page() {
  return <ThanksView data={Route.useLoaderData()} search={Route.useSearch()} />;
}
