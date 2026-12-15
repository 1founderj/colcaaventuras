// Analytics events (docs/PRD.md §17). No personal data is ever passed here.
// Events are pushed to window.dataLayer so any tool chosen later can read them.
type EventName =
  | "view_tour"
  | "cta_click"
  | "booking_start"
  | "booking_submit"
  | "booking_success"
  | "whatsapp_click"
  | "email_click"
  | "phone_click"
  | "language_switch"
  | "filter_use";

export function track(event: EventName, props: Record<string, string | number> = {}): void {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, ...props });
}
