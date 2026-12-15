import { createFileRoute } from "@tanstack/react-router";

import { loadAbout } from "@/content/load";
import { headFor } from "@/content/seo";
import { AboutView } from "@/views/ContentViews";
import { NotFoundView, RouteError } from "@/views/system";

// Generated from the localized path table in src/content/site.ts (see AGENTS.md).
export const Route = createFileRoute("/fr/a-propos")({
  loader: () => loadAbout("fr"),
  head: ({ loaderData }) => headFor(loaderData?.seo),
  component: Page,
  errorComponent: RouteError,
  notFoundComponent: () => <NotFoundView locale="fr" />,
});

function Page() {
  return <AboutView data={Route.useLoaderData()} />;
}
