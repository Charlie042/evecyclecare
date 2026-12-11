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

function zohoErrorMessage(err: unknown): string {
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

export async function sendWelcomeEmail(to: string) {
  const apiKey = requiredEnv("ZOHO_CPAAS_API_KEY");
  const fromRaw =
    requiredEnv("ZOHO_CPAAS_FROM_EMAIL") ?? "Eve <noreply@example.com>";
  const apiUrl = requiredEnv("ZOHO_CPAAS_API_URL") ?? "cpaas.zoho.com/";
  // Server-only — do not use NEXT_PUBLIC_* (that exposes the value to the browser).
  const siteUrl = requiredEnv("SITE_URL") ?? "http://localhost:3001";
  const communityUrl = requiredEnv("COMMUNITY_JOIN_URL");

  if (!communityUrl) {
    throw new Error(
      "COMMUNITY_JOIN_URL is not set. Add your Inner Circle invite link to .env.local.",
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
    const message = zohoErrorMessage(err);
    console.error("[waitlist] Zoho CPaaS error detail:", err);
    throw new Error(message);
  }
}
