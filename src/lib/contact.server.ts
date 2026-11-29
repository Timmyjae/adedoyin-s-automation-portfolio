import { createClient } from "@supabase/supabase-js";
import type { ContactInput } from "./contact-schema";

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function storeSubmission(d: ContactInput) {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Database not configured");
  const db = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await db.from("contact_submissions").insert({
    name: d.name, email: d.email, company: d.company || null, project_type: d.projectType,
    budget_range: d.budget || null, message: d.message,
  });
  if (error) {
    if (error.message.includes("rate_limited")) return "rate_limited" as const;
    console.error("contact insert failed", error.message);
    throw new Error("store_failed");
  }
  return "ok" as const;
}

export async function notifyOwner(d: ContactInput) {
  const to = process.env["CONTACT_TO_EMAIL"];
  const resendKey = process.env["RESEND_API_KEY"];
  if (!to || !resendKey) throw new Error("Email not configured");
  const lovableKey = process.env["LOVABLE_API_KEY"];
  // On Lovable the key is a connector key used via the gateway; elsewhere (e.g. Netlify) it is a direct Resend key.
  const useGateway = Boolean(lovableKey) && process.env["RESEND_DIRECT"] !== "true";
  const endpoint = useGateway ? "https://connector-gateway.lovable.dev/resend/emails" : "https://api.resend.com/emails";
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (useGateway) { headers["Authorization"] = `Bearer ${lovableKey}`; headers["X-Connection-Api-Key"] = resendKey; }
  else headers["Authorization"] = `Bearer ${resendKey}`;
  const rows: [string, string][] = [["Name", d.name], ["Email", d.email], ["Company", d.company || "—"], ["Project type", d.projectType], ["Budget", d.budget || "—"]];
  const html = `<h2>New portfolio enquiry</h2><table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table><p><b>Message</b></p><p style="white-space:pre-wrap">${esc(d.message)}</p>`;
  const res = await fetch(endpoint, {
    method: "POST", headers,
    body: JSON.stringify({ from: "Portfolio <onboarding@resend.dev>", to: [to], reply_to: d.email, subject: `New enquiry from ${d.name}`, html }),
  });
  if (!res.ok) {
    console.error(`Resend failed [${res.status}]: ${await res.text()}`);
    throw new Error("email_failed");
  }
}
