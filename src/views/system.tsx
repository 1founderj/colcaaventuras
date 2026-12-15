import { useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect } from "react";

import { Layout } from "@/components/site/Layout";
import { LocLink } from "@/components/site/LocLink";
import { PageHead } from "@/components/site/parts";
import { localeFromPath } from "@/content/site";
import type { Locale } from "@/content/types";
import { UI_BY_LOCALE } from "@/content/ui";
import { reportLovableError } from "@/lib/lovable-error-reporting";

export function NotFoundView({ locale }: { locale: Locale }) {
  const ui = UI_BY_LOCALE[locale];
  return (
    <Layout locale={locale} page="home">
      <PageHead eyebrow="404" title={ui.notFound.h1} intro={ui.notFound.text} />
      <div className="wrap">
        <div className="flex flex-col gap-3 sm:flex-row">
          <LocLink locale={locale} page="tours" className="btn btn-primary">
            {ui.cta.viewAll}
          </LocLink>
          <LocLink locale={locale} page="contact" className="btn btn-outline text-night">
            {ui.nav.contact}
          </LocLink>
        </div>
      </div>
    </Layout>
  );
}

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  const locale = localeFromPath(router.state.location.pathname);
  const ui = UI_BY_LOCALE[locale];
  useEffect(() => {
    console.error(error);
    reportLovableError(error, { boundary: "route_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-4xl">{ui.error.h1}</h1>
        <p className="mt-3 text-muted-foreground">{ui.error.text}</p>
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="btn btn-primary mt-6"
        >
          {ui.error.retry}
        </button>
      </div>
    </div>
  );
}
