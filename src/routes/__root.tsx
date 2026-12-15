import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import { localeFromPath } from "../content/site";
import { NotFoundView, RouteError } from "../views/system";

function NotFoundComponent() {
  const pathname = useRouterState({ select: (st) => st.location.pathname });
  return <NotFoundView locale={localeFromPath(pathname)} />;
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Site-wide defaults. Each content route sets its own head() through headFor(); never add
    // og:image or twitter:image here: every page without its own would inherit it.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Colca Aventuras" },
      {
        name: "description",
        content: "Tours en Arequipa, la Laguna de Salinas y el Cañón del Colca.",
      },
      { name: "theme-color", content: "#0E2A47" },
      { property: "og:title", content: "Colca Aventuras" },
      {
        property: "og:description",
        content: "Tours en Arequipa, la Laguna de Salinas y el Cañón del Colca.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: RouteError,
});

function RootShell({ children }: { children: ReactNode }) {
  // Each language has its own URLs, so the document language follows the path.
  const pathname = useRouterState({ select: (st) => st.location.pathname });
  return (
    <html lang={localeFromPath(pathname)}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
