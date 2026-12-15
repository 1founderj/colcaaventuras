import { createFileRoute } from "@tanstack/react-router";

import { loadGuide } from "@/content/load";
import { headFor } from "@/content/seo";
import { GuideView } from "@/views/ContentViews";
import { NotFoundView, RouteError } from "@/views/system";

// Generated from the localized path table in src/content/site.ts (see AGENTS.md).
export const Route = createFileRoute("/de/reisefuehrer/$slug")({
  loader: ({ params }) => loadGuide("de", params.slug),
  head: ({ loaderData }) => headFor(loaderData?.seo),
  component: Page,
  errorComponent: RouteError,
  notFoundComponent: () => <NotFoundView locale="de" />,
});

function Page() {
  return <GuideView data={Route.useLoaderData()} />;
}
