import { describe, expect, it } from "vitest";
import { contactSchema, isLikelySpam } from "@/lib/contact-schema";

describe("contact form rules", () => {
  it("rejects a filled honeypot", () => expect(isLikelySpam({ website: "x" })).toBe(true));
  it("rejects submissions sent too fast", () => expect(isLikelySpam({ startedAt: 1000 }, 2000)).toBe(true));
  it("accepts a normal human submission", () => expect(isLikelySpam({ website: "", startedAt: 0 }, 10000)).toBe(false));
  it("company is required", () => {
    expect(contactSchema.safeParse({ name: "A", email: "a@b.co", company: " ", projectType: "Other", message: "Hello there friend" }).success).toBe(false);
  });
  it("budget is optional", () => {
    expect(contactSchema.safeParse({ name: "A", email: "a@b.co", company: "Acme", projectType: "Other", message: "Hello there friend" }).success).toBe(true);
  });
});
