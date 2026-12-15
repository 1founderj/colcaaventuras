import { createFileRoute } from "@tanstack/react-router";

import { loadHome } from "@/content/load";
import { headFor } from "@/content/seo";
import { HomeView } from "@/views/HomeView";
import { NotFoundView, RouteError } from "@/views/system";

// Generated from the localized path table in src/content/site.ts (see AGENTS.md).
export const Route = createFileRoute("/")({
  loader: () => loadHome("es"),
  head: ({ loaderData }) => headFor(loaderData?.seo),
  component: Page,
  errorComponent: RouteError,
  notFoundComponent: () => <NotFoundView locale="es" />,
});

function Page() {
  return <HomeView data={Route.useLoaderData()} />;
}
