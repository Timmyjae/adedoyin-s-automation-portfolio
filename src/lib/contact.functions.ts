import { createServerFn } from "@tanstack/react-start";
import { contactSchema, isLikelySpam } from "./contact-schema";
import { notifyOwner, storeSubmission } from "./contact.server";

export type ContactResult = { ok: true } | { ok: false; error: string };

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }): Promise<ContactResult> => {
    if (isLikelySpam(data)) return { ok: true }; // silently drop bots
    try {
      const stored = await storeSubmission(data);
      if (stored === "rate_limited") return { ok: false, error: "You've sent several messages recently. Please try again later." };
    } catch {
      return { ok: false, error: "Your message couldn't be sent. Please try again in a moment." };
    }
    try {
      await notifyOwner(data);
    } catch {
      return { ok: false, error: "Your message was saved but the notification failed. Please try again or reach out via LinkedIn." };
    }
    return { ok: true };
  });
