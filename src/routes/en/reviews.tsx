import { createFileRoute } from "@tanstack/react-router";

import { loadSimple } from "@/content/load";
import { headFor } from "@/content/seo";
import { ReviewsView } from "@/views/ContentViews";
import { NotFoundView, RouteError } from "@/views/system";

// Generated from the localized path table in src/content/site.ts (see AGENTS.md).
export const Route = createFileRoute("/en/reviews")({
  loader: () => loadSimple("en", "reviews"),
  head: ({ loaderData }) => headFor(loaderData?.seo),
  component: Page,
  errorComponent: RouteError,
  notFoundComponent: () => <NotFoundView locale="en" />,
});

function Page() {
  return <ReviewsView data={Route.useLoaderData()} />;
}
