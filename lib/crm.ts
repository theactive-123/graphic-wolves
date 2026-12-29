import "server-only";
import { visitorHeaders } from "./client-ip";

type FormKind = "newsletter" | "contact" | "schedule";

export async function sendCrmLead(
  form: FormKind,
  fields: Record<string, unknown>,
  request?: Request,
  submittedUrl?: unknown
): Promise<boolean> {
  let pageUrl: string | undefined;
  try {
    const referrer = typeof submittedUrl === "string" ? submittedUrl : request?.headers.get("referer");
    if(referrer){const url=new URL(referrer);if(["https:","http:"].includes(url.protocol)&&url.origin===new URL(request!.url).origin&&!url.username&&!url.password){url.hash="";pageUrl=url.href;}}
  } catch {}
  const baseUrl = process.env.CRM_BASE_URL;
  const apiKey = process.env.CRM_SITE_API_KEY;
  if (!baseUrl || !apiKey || !/^[a-f0-9]{64}$/.test(apiKey)) {
    console.error("CRM delivery skipped: server environment is not configured.");
    return false;
  }

  try {
    const response = await fetch(
      new URL("/api/custom-lead", baseUrl),
      {
        method: "POST",
        headers: {
          // The visitor's real IP, browser and known location (Cloudflare/Vercel/Hostinger aware),
          // so the CRM records the visitor and not this website's server.
          ...(request ? visitorHeaders(request) : {}),
          "Content-Type": "application/json",
          "x-crm-api-key": apiKey,
        },
        body: JSON.stringify({
          type: "form",
          source: `nextjs-${form}-form`,
          data: {
            form_type: form,
            fields: {
              ...fields,
              ...(pageUrl && { page_url: pageUrl, route: new URL(pageUrl).pathname }),
            },
            url: pageUrl,
          },
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      }
    );
    if (!response.ok) {
      console.error("CRM lead delivery failed:", form, response.status);
      return false;
    }
    const result = await response.json();
    if (result.success !== true || typeof result.lead_id !== "string") {
      console.error("CRM returned an unexpected response:", form);
      return false;
    }
    return true;
  } catch {
    console.error("CRM lead delivery failed:", form, "network or response error");
    return false;
  }
}