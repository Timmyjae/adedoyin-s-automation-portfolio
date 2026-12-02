import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  company: z.string().trim().min(1, "Please enter your company").max(150),
  projectType: z.string().trim().min(1, "Please choose a project type").max(100),
  budget: z.string().trim().max(100).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(3000),
  website: z.string().max(200).optional(), // honeypot
  startedAt: z.number().optional(),
});
export type ContactInput = z.infer<typeof contactSchema>;

/** True when the submission looks automated (honeypot filled or sent too fast). */
export function isLikelySpam(d: Pick<ContactInput, "website" | "startedAt">, now = Date.now()) {
  if (d.website && d.website.length > 0) return true;
  if (d.startedAt !== undefined && now - d.startedAt < 2500) return true;
  return false;
}
