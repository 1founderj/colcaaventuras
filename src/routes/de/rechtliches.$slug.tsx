import { createFileRoute } from "@tanstack/react-router";

import { loadLegal } from "@/content/load";
import { headFor } from "@/content/seo";
import { LegalView } from "@/views/ContentViews";
import { NotFoundView, RouteError } from "@/views/system";

// Generated from the localized path table in src/content/site.ts (see AGENTS.md).
export const Route = createFileRoute("/de/rechtliches/$slug")({
  loader: ({ params }) => loadLegal("de", params.slug),
  head: ({ loaderData }) => headFor(loaderData?.seo),
  component: Page,
  errorComponent: RouteError,
  notFoundComponent: () => <NotFoundView locale="de" />,
});

function Page() {
  return <LegalView data={Route.useLoaderData()} />;
}
