/**
 * Vercel Serverless Function: POST /api/lead
 *
 * Uses native fetch against the Resend API (zero extra npm dependencies).
 * Environment variables to configure in Vercel Project Settings:
 *   - RESEND_API_KEY      (required)
 *   - LEAD_FROM_EMAIL     (optional, defaults to "Atlas-V Website <onboarding@resend.dev>")
 *   - PRICING_TO_EMAIL    (optional, defaults to "admin@tenzoredge.com")
 *   - CONTACT_TO_EMAIL    (optional, defaults to "support@tenzoredge.com")
 */

interface LeadPayload {
  intent?: string;
  name?: string;
  company?: string;
  workEmail?: string;
  phone?: string;
  companyType?: string;
  assetCount?: string;
  plan?: string;
  message?: string;
  consent?: boolean;
  website?: string;
  elapsedMs?: number;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown, max = 1000): string {
  return String(value ?? "")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, max);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export async function POST(request: Request): Promise<Response> {
  let payload: LeadPayload;
  try {
    payload = (await request.json()) as LeadPayload;
  } catch {
    return jsonResponse({ ok: false, error: "Invalid request body." }, 400);
  }

  // Honeypot check — pretend success for bots.
  if (clean(payload.website).length > 0) {
    return jsonResponse({ ok: true });
  }

  // Time-to-submit check.
  if (typeof payload.elapsedMs === "number" && payload.elapsedMs < 2000) {
    return jsonResponse(
      { ok: false, error: "Please wait a moment and try submitting again." },
      400
    );
  }

  const intent = payload.intent === "pricing" ? "pricing" : "contact";
  const name = clean(payload.name, 120);
  const company = clean(payload.company, 160);
  const workEmail = clean(payload.workEmail, 191);
  const phone = clean(payload.phone, 40);
  const companyType = clean(payload.companyType, 80);
  const assetCount = clean(payload.assetCount, 80);
  const plan = clean(payload.plan, 80);
  const message = String(payload.message ?? "").trim().slice(0, 2000);

  if (name.length < 2 || company.length < 2 || !EMAIL_RE.test(workEmail) || !companyType || !payload.consent) {
    return jsonResponse(
      { ok: false, error: "Please fill in all required fields correctly." },
      400
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Missing RESEND_API_KEY environment variable.");
    return jsonResponse(
      { ok: false, error: "Email delivery is not configured yet. Please email us directly." },
      500
    );
  }

  const toEmail =
    intent === "pricing"
      ? process.env.PRICING_TO_EMAIL ?? "admin@tenzoredge.com"
      : process.env.CONTACT_TO_EMAIL ?? "support@tenzoredge.com";

  const fromEmail =
    process.env.LEAD_FROM_EMAIL ?? "Atlas-V Website <noreply@atlaste.com>";

  const subject =
    intent === "pricing"
      ? `Atlas-V Pricing Request — ${company}`
      : `Atlas-V Demo / Contact Enquiry — ${company}`;

  const rows: [string, string][] = [
    ["Type", intent === "pricing" ? "Pricing Request" : "Contact / Demo Request"],
    ["Name", name],
    ["Company", company],
    ["Work email", workEmail],
    ["Phone", phone || "—"],
    ["Company type", companyType],
    ["Assets", assetCount || "—"],
  ];
  if (plan) rows.push(["Plan interest", plan]);

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;color:#0B0D12;line-height:1.5">
      <h2 style="margin:0 0 12px">${escapeHtml(subject)}</h2>
      <table style="border-collapse:collapse;width:100%;max-width:600px">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="padding:6px 12px 6px 0;color:#5B6070;font-weight:600;vertical-align:top">${escapeHtml(label)}</td><td style="padding:6px 0">${escapeHtml(value)}</td></tr>`
          )
          .join("")}
      </table>
      ${
        message
          ? `<h3 style="margin:18px 0 6px">Message</h3><p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>`
          : ""
      }
    </div>
  `;

  const resendRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: workEmail,
      subject,
      html,
    }),
  });

  if (!resendRes.ok) {
    const errText = await resendRes.text();
    console.error("Resend API error:", resendRes.status, errText);
    return jsonResponse(
      { ok: false, error: "Could not send your request. Please try again later." },
      502
    );
  }

  return jsonResponse({ ok: true });
}
