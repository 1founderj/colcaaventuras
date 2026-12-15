import { notifyOwner } from "@lovable.dev/email-js";

import { getContent } from "@/content/load";
import type { BookingInput, ContactInput } from "./leads";
import { todayInArequipa } from "./leads";

export async function storeBooking(data: BookingInput): Promise<{ ok: boolean; ref?: string }> {
  if (data.date < todayInArequipa()) return { ok: false };
  const id = crypto.randomUUID();
  const ref = `CA-${id.slice(0, 8).toUpperCase()}`;
  const tourName = (await getContent("es")).tours[data.tourId].name;
  const spam = data.website.length > 0;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.from("booking_requests").insert({
    id,
    reference: ref,
    kind: data.kind,
    tour_id: data.tourId,
    tour_name: tourName,
    desired_date: data.date,
    adults: data.adults,
    children: data.children,
    children_ages: data.childrenAges || null,
    pickup: data.pickup || null,
    guide_language: data.guideLanguage,
    name: data.name,
    email: data.email,
    phone: data.phone,
    comments: data.comments || null,
    locale: data.locale,
    source: data.source || null,
    consent: true,
    is_spam: spam,
  });
  if (error) {
    console.error("booking_requests insert failed", error.message);
    return { ok: false };
  }
  if (spam) return { ok: true, ref };
  await notifyOwner(
    {
      subject: `Nueva ${data.kind === "enquiry" ? "consulta de disponibilidad" : "solicitud de reserva"} ${ref}`,
      text: [
        `Tour: ${tourName}`,
        `Fecha deseada: ${data.date}`,
        `Adultos: ${data.adults} · Niños: ${data.children}${data.childrenAges ? ` (edades: ${data.childrenAges})` : ""}`,
        `Hotel o zona de recojo: ${data.pickup || "-"}`,
        `Idioma del guía: ${data.guideLanguage} · Idioma del sitio: ${data.locale}`,
        "",
        `Nombre: ${data.name}`,
        `Correo: ${data.email}`,
        `WhatsApp/teléfono: ${data.phone}`,
        "",
        `Comentarios: ${data.comments || "-"}`,
      ].join("\n"),
      replyTo: data.email,
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `booking-${id}` },
  );
  return { ok: true, ref };
}

export async function storeContact(data: ContactInput): Promise<{ ok: boolean }> {
  const id = crypto.randomUUID();
  const spam = data.website.length > 0;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.from("contact_messages").insert({
    id,
    name: data.name,
    email: data.email,
    phone: data.phone || null,
    tour_id: data.tourId || null,
    message: data.message,
    locale: data.locale,
    consent: true,
    is_spam: spam,
  });
  if (error) {
    console.error("contact_messages insert failed", error.message);
    return { ok: false };
  }
  if (spam) return { ok: true };
  await notifyOwner(
    {
      subject: "Nuevo mensaje de contacto",
      text: [
        `Nombre: ${data.name}`,
        `Correo: ${data.email}`,
        `Teléfono: ${data.phone || "-"}`,
        `Tour de interés: ${data.tourId || "-"}`,
        `Idioma del sitio: ${data.locale}`,
        "",
        data.message,
      ].join("\n"),
      replyTo: data.email,
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
  );
  return { ok: true };
}
