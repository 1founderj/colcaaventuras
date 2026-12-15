import { createFileRoute } from "@tanstack/react-router";

import { loadGuides } from "@/content/load";
import { headFor } from "@/content/seo";
import { GuidesView } from "@/views/ContentViews";
import { NotFoundView, RouteError } from "@/views/system";

// Generated from the localized path table in src/content/site.ts (see AGENTS.md).
export const Route = createFileRoute("/de/reisefuehrer/")({
  loader: () => loadGuides("de"),
  head: ({ loaderData }) => headFor(loaderData?.seo),
  component: Page,
  errorComponent: RouteError,
  notFoundComponent: () => <NotFoundView locale="de" />,
});

function Page() {
  return <GuidesView data={Route.useLoaderData()} />;
}
