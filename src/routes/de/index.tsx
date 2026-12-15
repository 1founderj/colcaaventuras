import { createFileRoute } from "@tanstack/react-router";

import { loadHome } from "@/content/load";
import { headFor } from "@/content/seo";
import { HomeView } from "@/views/HomeView";
import { NotFoundView, RouteError } from "@/views/system";

// Generated from the localized path table in src/content/site.ts (see AGENTS.md).
export const Route = createFileRoute("/de/")({
  loader: () => loadHome("de"),
  head: ({ loaderData }) => headFor(loaderData?.seo),
  component: Page,
  errorComponent: RouteError,
  notFoundComponent: () => <NotFoundView locale="de" />,
});

function Page() {
  return <HomeView data={Route.useLoaderData()} />;
}
