import { createClient } from "@supabase/supabase-js";
import type { ContactInput } from "./contact-schema";

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function db() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Database not configured");
  return createClient(url, key, { auth: { persistSession: false } });
}

export type Stored = { id: string; token: string };

/** Saves the enquiry through the checked database function; returns its id and a private one-time token. */
export async function storeSubmission(d: ContactInput): Promise<Stored | "rate_limited"> {
  const { data, error } = await db().rpc("submit_contact_enquiry", {
    p_name: d.name, p_email: d.email, p_company: d.company, p_project_type: d.projectType,
    p_budget_range: d.budget || "", p_message: d.message,
  });
  if (error) {
    if (error.message.includes("rate_limited")) return "rate_limited";
    console.error("contact insert failed", error.message);
    throw new Error("store_failed");
  }
  const row = Array.isArray(data) ? data[0] : data;
  if (!row?.enquiry_id || !row?.claim_token) throw new Error("store_failed");
  return { id: row.enquiry_id, token: row.claim_token };
}

/** Sends the owner alert at most once: the database atomically grants a single claim per enquiry. */
export async function notifyOnce(d: ContactInput, s: Stored): Promise<"sent" | "already_handled" | "failed"> {
  const client = db();
  const { data: claimed, error } = await client.rpc("claim_contact_notification", { p_id: s.id, p_token: s.token });
  if (error) { console.error("claim failed", error.message); return "failed"; }
  if (!claimed) return "already_handled";
  let ok = true; let msg: string | null = null;
  try { await notifyOwner(d); } catch (e) { ok = false; msg = e instanceof Error ? e.message : "email_failed"; }
  const { error: cErr } = await client.rpc("complete_contact_notification", { p_id: s.id, p_token: s.token, p_success: ok, p_error: msg ?? "" });
  if (cErr) console.error("status update failed", cErr.message);
  return ok ? "sent" : "failed";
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
  const rows: [string, string][] = [["Name", d.name], ["Email", d.email], ["Company", d.company], ["Project type", d.projectType], ["Budget", d.budget || "—"]];
  const html = `<h2>New portfolio enquiry</h2><table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table><p><b>Message</b></p><p style="white-space:pre-wrap">${esc(d.message)}</p>`;
  const res = await fetch(endpoint, {
    method: "POST", headers,
    body: JSON.stringify({ from: "Portfolio <onboarding@resend.dev>", to: [to], reply_to: d.email, subject: `New enquiry from ${d.name}`, html }),
  });
  if (!res.ok) {
    console.error(`Resend failed [${res.status}]: ${await res.text()}`);
    throw new Error(`email_failed_${res.status}`);
  }
}
