import { ApiError, SendMailClient } from "zohocpaas";
import {
  welcomeEmailHtml,
  welcomeEmailSubject,
  welcomeEmailText,
} from "./welcome-email";

function requiredEnv(name: string) {
  const value = process.env[name]?.trim();
  return value || null;
}

function parseFrom(from: string): { address: string; name: string } {
  const match = from.match(/^\s*(.*?)\s*<([^>]+)>\s*$/);
  if (match) {
    return {
      name: match[1].replace(/^["']|["']$/g, "").trim() || "Eve",
      address: match[2].trim(),
    };
  }
  return { name: "Eve", address: from };
}

function zohoDetail(err: unknown): string {
  if (err instanceof ApiError) {
    const details = [
      err.message,
      `status=${err.statusCode}`,
      err.data ? JSON.stringify(err.data) : null,
    ].filter(Boolean);
    return details.join(" | ") || "Zoho CPaaS rejected the request.";
  }
  if (err instanceof Error) return err.message;
  return "Failed to send welcome email.";
}

/** Safe message for the browser / API client. */
export function publicWelcomeEmailError(detail: string): {
  error: string;
  code: string;
} {
  if (detail.includes("COMMUNITY_JOIN_URL")) {
    return {
      code: "missing_community_url",
      error: "Community join link is not configured on the server.",
    };
  }
  if (detail.includes("ZOHO_CPAAS_API_KEY")) {
    return {
      code: "missing_api_key",
      error: "Email service API key is not configured on the server.",
    };
  }
  if (detail.includes("ZOHO_CPAAS_FROM_EMAIL")) {
    return {
      code: "missing_from_email",
      error:
        "Sender email is not configured on the server. Set ZOHO_CPAAS_FROM_EMAIL to Eve <contact@evecyclecare.com>.",
    };
  }
  if (detail.includes("SM_111") || /Sender address not verified/i.test(detail)) {
    return {
      code: "sender_unverified",
      error: "Sender address is not verified in Zoho CPaaS.",
    };
  }
  if (detail.includes("SERR_157") || /API key is invalid/i.test(detail)) {
    return {
      code: "invalid_api_key",
      error: "Zoho API key appears invalid.",
    };
  }
  if (detail.includes("SERR_156") || /allowed IPs/i.test(detail)) {
    return {
      code: "ip_blocked",
      error:
        "Zoho is blocking this server IP. Disable IP restriction on the Agent or allow Vercel.",
    };
  }
  if (detail.includes("Access Denied") || detail.includes("status=401")) {
    return {
      code: "zoho_denied",
      error:
        "Zoho rejected the email request. Check API key, from-address, and Agent domain settings.",
    };
  }
  return {
    code: "send_failed",
    error:
      "We couldn't send the welcome email just now. Please try again in a moment.",
  };
}

export async function sendWelcomeEmail(to: string) {
  const apiKey = requiredEnv("ZOHO_CPAAS_API_KEY");
  const fromRaw = requiredEnv("ZOHO_CPAAS_FROM_EMAIL");
  const apiUrl = requiredEnv("ZOHO_CPAAS_API_URL") ?? "cpaas.zoho.com/";
  // Server-only — do not use NEXT_PUBLIC_* (that exposes the value to the browser).
  const siteUrl = requiredEnv("SITE_URL") ?? "https://www.evecyclecare.com";
  const communityUrl = requiredEnv("COMMUNITY_JOIN_URL");

  if (!communityUrl) {
    throw new Error("COMMUNITY_JOIN_URL is not set.");
  }

  if (!fromRaw) {
    throw new Error(
      "ZOHO_CPAAS_FROM_EMAIL is not set. Use a verified sender like Eve <contact@evecyclecare.com>.",
    );
  }

  const payload = {
    siteUrl,
    communityUrl,
  };

  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("ZOHO_CPAAS_API_KEY is not configured.");
    }
    console.warn(
      "[waitlist] ZOHO_CPAAS_API_KEY missing — welcome email skipped in development.",
      { to, communityUrl },
    );
    return { skipped: true as const };
  }

  const from = parseFrom(fromRaw);
  const client = new SendMailClient({
    url: apiUrl,
    apiKey,
  });

  try {
    const result = await client.sendMail({
      from,
      to: [{ email_address: { address: to, name: to } }],
      subject: welcomeEmailSubject(),
      htmlbody: welcomeEmailHtml(payload),
      textbody: welcomeEmailText(payload),
      track_opens: true,
      track_clicks: true,
      client_reference: `eve-waitlist:${to}`,
    });

    return { skipped: false as const, result };
  } catch (err) {
    const detail = zohoDetail(err);
    console.error("[waitlist] Zoho CPaaS error detail:", detail);
    throw new Error(detail);
  }
}
