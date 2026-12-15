import { createFileRoute } from "@tanstack/react-router";

import { loadDestination } from "@/content/load";
import { headFor } from "@/content/seo";
import { DestinationView } from "@/views/ContentViews";
import { NotFoundView, RouteError } from "@/views/system";

// Generated from the localized path table in src/content/site.ts (see AGENTS.md).
export const Route = createFileRoute("/fr/destinations/$slug")({
  loader: ({ params }) => loadDestination("fr", params.slug),
  head: ({ loaderData }) => headFor(loaderData?.seo),
  component: Page,
  errorComponent: RouteError,
  notFoundComponent: () => <NotFoundView locale="fr" />,
});

function Page() {
  return <DestinationView data={Route.useLoaderData()} />;
}
