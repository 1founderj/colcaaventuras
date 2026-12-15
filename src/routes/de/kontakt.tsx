import { createFileRoute } from "@tanstack/react-router";

import { loadContact } from "@/content/load";
import { headFor } from "@/content/seo";
import { ContactView } from "@/views/FormViews";
import { NotFoundView, RouteError } from "@/views/system";

// Generated from the localized path table in src/content/site.ts (see AGENTS.md).
export const Route = createFileRoute("/de/kontakt")({
  loader: () => loadContact("de"),
  head: ({ loaderData }) => headFor(loaderData?.seo),
  component: Page,
  errorComponent: RouteError,
  notFoundComponent: () => <NotFoundView locale="de" />,
});

function Page() {
  return <ContactView data={Route.useLoaderData()} />;
}
