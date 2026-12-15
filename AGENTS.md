<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project rules

- **Source of truth.** `docs/PRD.md` defines the product. Operational tour data lives once in `src/content/tours.ts`; texts are per-language layers in `src/content/locale/{es,en,fr,de}.ts` and `src/content/ui/*`. Why: one fact, four languages, no drift.
- **Never invent facts.** Missing operational, legal or review data is `null` and renders as "to be confirmed"; provisional tours have no price and the enquiry CTA. Why: PRD §2.3.
- **Localized routes.** Spanish has no prefix; `/en`, `/fr`, `/de` use the localized paths in `PATHS` (`src/content/site.ts`). Each page×language is a thin route file under `src/routes` that calls a loader from `src/content/load.ts` and renders a view from `src/views`. Adding a page means adding its `PATHS` entry and four route files. Why: every language needs its own crawlable URL and hreflang.
- **Links.** Use `LocLink` (`src/components/site/LocLink.tsx`) for in-app links; CTAs pass `cta={{ tour, action, position }}`. Why: PRD §9.1 tracking.
- **Long texts load per language.** Only loaders call `getContent(locale)` (dynamic import); views receive the slice they need. Guides should move to the database if the collection keeps growing. Why: server memory.
- **Head.** Every route uses `headFor(seo)` from `src/content/seo.ts` (canonical, hreflang, JSON-LD). No `AggregateRating` without real, visible reviews.
- **Forms.** Booking and contact submit through `src/lib/leads.functions.ts`, are stored in `booking_requests` / `contact_messages` and notify the project owner. No payment data, no rate limiting in app code.
