import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { href, type PageKey } from "@/content/site";
import type { Locale } from "@/content/types";
import { track } from "@/lib/track";

type Props = {
  locale: Locale;
  page: PageKey;
  slug?: string | undefined;
  search?: Record<string, string | number> | undefined;
  // CTA tracking (docs/PRD.md §9.1): every CTA knows its tour, action and position.
  cta?: { tour?: string; action: string; position: string } | undefined;
  className?: string;
  onClick?: () => void;
  "aria-current"?: "true" | "page" | undefined;
  "aria-label"?: string;
  children: ReactNode;
};

// Localized in-app link. Every localized path has its own route file under src/routes, so the
// computed string always names a real route; the single cast keeps that in one place.
export function LocLink({
  locale,
  page,
  slug,
  search,
  cta,
  children,
  onClick,
  className,
  ...aria
}: Props) {
  const to = href(locale, page, slug);
  return (
    <Link
      to={to as "/"}
      search={(search ?? {}) as never}
      className={className}
      data-tour-id={cta?.tour}
      data-cta-action={cta?.action}
      data-cta-position={cta?.position}
      aria-current={aria["aria-current"]}
      aria-label={aria["aria-label"]}
      onClick={() => {
        if (cta)
          track("cta_click", {
            tour_id: cta.tour ?? "",
            locale,
            action: cta.action,
            cta_position: cta.position,
          });
        onClick?.();
      }}
    >
      {children}
    </Link>
  );
}
