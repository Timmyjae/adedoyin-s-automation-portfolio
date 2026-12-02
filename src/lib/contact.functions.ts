import { createServerFn } from "@tanstack/react-start";
import { contactSchema, isLikelySpam } from "./contact-schema";
import { notifyOnce, storeSubmission } from "./contact.server";

export type ContactResult = { ok: true } | { ok: false; error: string };

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }): Promise<ContactResult> => {
    if (isLikelySpam(data)) return { ok: true }; // silently drop bots
    let stored;
    try {
      stored = await storeSubmission(data);
    } catch {
      return { ok: false, error: "Your message couldn't be sent. Please try again in a moment." };
    }
    if (stored === "rate_limited") return { ok: false, error: "You've sent several messages recently. Please try again later." };
    const result = await notifyOnce(data, stored);
    if (result === "failed") {
      return { ok: false, error: "Your message was saved, but the email alert didn't go through. There's no need to send it again; you can also reach out via LinkedIn." };
    }
    return { ok: true };
  });
