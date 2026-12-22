export type CompanyType = "IT service company" | "Internal IT team" | "Other";
export type LeadIntent = "contact" | "pricing";

export interface LeadSubmission {
  intent: LeadIntent;
  name: string;
  company: string;
  workEmail: string;
  phone: string;
  companyType: CompanyType | "";
  assetCount: string;
  plan: string;
  message: string;
  consent: boolean;
  /** Honeypot — must stay empty for real users. */
  website: string;
  /** Milliseconds elapsed between form mount and submit. */
  elapsedMs: number;
}

export interface SubmitLeadResult {
  ok: boolean;
  error?: string;
}

const LEAD_ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT ?? "/api/lead";

function isLocalPreview(): boolean {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1";
}

/**
 * Single submission target for both Contact (/contact/) and Request Pricing (/pricing/).
 *
 * Calls the serverless endpoint (/api/lead), which sends email through Resend using
 * the server-side RESEND_API_KEY environment variable:
 *   - intent === "pricing" -> admin@tenzoredge.com (PRICING_TO_EMAIL)
 *   - intent === "contact" -> support@tenzoredge.com (CONTACT_TO_EMAIL)
 *
 * Serverless handlers are included for both:
 *   - Vercel:  api/lead.ts
 *   - Netlify: netlify/functions/lead.ts (routed via netlify.toml)
 *
 * Never put RESEND_API_KEY in client code.
 */
export async function submitLead(data: LeadSubmission): Promise<SubmitLeadResult> {
  if (data.website.trim().length > 0) {
    return { ok: true };
  }

  try {
    const res = await fetch(LEAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      return { ok: true };
    }

    // Local static preview (e.g. `npx serve out`) has no serverless runtime.
    if (res.status === 404 && isLocalPreview()) {
      console.info("[Atlas-V lead submission — local static preview]", data);
      return { ok: true };
    }

    let message = "Could not send your request right now. Please try again.";
    try {
      const json = (await res.json()) as { error?: string };
      if (json.error) message = json.error;
    } catch {
      // keep default message
    }
    return { ok: false, error: message };
  } catch {
    if (isLocalPreview()) {
      console.info("[Atlas-V lead submission — local static preview]", data);
      return { ok: true };
    }
    return {
      ok: false,
      error: "Network error while sending your request. Please try again.",
    };
  }
}
