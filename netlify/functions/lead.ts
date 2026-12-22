/**
 * Netlify Function: /.netlify/functions/lead (rewritten from POST /api/lead via netlify.toml)
 *
 * Reuses the exact same Web Request/Response handler as api/lead.ts.
 * Environment variables to configure in Netlify Site Settings:
 *   - RESEND_API_KEY      (required)
 *   - LEAD_FROM_EMAIL     (optional, defaults to "Atlas-V Website <noreply@atlaste.com>")
 *   - PRICING_TO_EMAIL    (optional, defaults to "admin@tenzoredge.com")
 *   - CONTACT_TO_EMAIL    (optional, defaults to "support@tenzoredge.com")
 */
import { POST } from "../../api/lead";

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ ok: false, error: "Method not allowed." }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }
  return POST(request);
}
