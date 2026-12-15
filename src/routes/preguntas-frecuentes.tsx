import { createFileRoute } from "@tanstack/react-router";

import { loadFaq } from "@/content/load";
import { headFor } from "@/content/seo";
import { FaqView } from "@/views/ContentViews";
import { NotFoundView, RouteError } from "@/views/system";

// Generated from the localized path table in src/content/site.ts (see AGENTS.md).
export const Route = createFileRoute("/preguntas-frecuentes")({
  loader: () => loadFaq("es"),
  head: ({ loaderData }) => headFor(loaderData?.seo),
  component: Page,
  errorComponent: RouteError,
  notFoundComponent: () => <NotFoundView locale="es" />,
});

function Page() {
  return <FaqView data={Route.useLoaderData()} />;
}
