import { createServerFn } from "@tanstack/react-start";

import { bookingSchema, contactSchema } from "./leads";
import { storeBooking, storeContact } from "./leads.server";

export const submitBooking = createServerFn({ method: "POST" })
  .inputValidator((d) => bookingSchema.parse(d))
  .handler(async ({ data }) => storeBooking(data));

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => storeContact(data));
