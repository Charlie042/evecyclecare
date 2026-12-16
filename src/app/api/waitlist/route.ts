import { NextResponse } from "next/server";
import {
  publicWelcomeEmailError,
  sendWelcomeEmail,
} from "@/lib/send-welcome-email";
import {
  countActiveSubscribers,
  remainingWaitlistSpots,
  unsubscribeUrl,
  upsertSubscriber,
} from "@/lib/subscribers";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid request.", code: "invalid_json" },
        { status: 400 },
      );
    }

    const email =
      typeof body === "object" &&
      body !== null &&
      "email" in body &&
      typeof (body as { email: unknown }).email === "string"
        ? (body as { email: string }).email.trim().toLowerCase()
        : "";

    const consented =
      typeof body === "object" &&
      body !== null &&
      "consented" in body &&
      (body as { consented: unknown }).consented === true;

    if (!email || !EMAIL_RE.test(email)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please enter a valid email address.",
          code: "invalid_email",
        },
        { status: 400 },
      );
    }

    if (!consented) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please agree to receive Eve waitlist updates to continue.",
          code: "consent_required",
        },
        { status: 400 },
      );
    }

    let unsubToken: string;
    try {
      const { subscriber } = await upsertSubscriber(email);
      unsubToken = subscriber.unsubToken;
    } catch (err) {
      console.error("[waitlist] subscriber save failed:", err);
      return NextResponse.json(
        {
          ok: false,
          error:
            "We couldn't save your signup just now. Please try again in a moment.",
          code: "db_error",
        },
        { status: 500 },
      );
    }

    const siteUrl =
      process.env.SITE_URL?.trim() || "https://www.evecyclecare.com";
    const unsub = unsubscribeUrl(siteUrl, unsubToken);

    try {
      await sendWelcomeEmail(email, { unsubscribeUrl: unsub });
    } catch (err) {
      const detail =
        err instanceof Error ? err.message : "Could not send the welcome email.";
      console.error("[waitlist] welcome email failed:", detail);
      const { error, code } = publicWelcomeEmailError(detail);
      // Signup is saved; still report email failure.
      const count = remainingWaitlistSpots(await countActiveSubscribers());
      return NextResponse.json(
        { ok: false, error, code, count },
        { status: 500 },
      );
    }

    const count = remainingWaitlistSpots(await countActiveSubscribers());
    return NextResponse.json({ ok: true, count });
  } catch (err) {
    console.error("[waitlist] unexpected error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Something went wrong. Please try again.",
        code: "unexpected",
      },
      { status: 500 },
    );
  }
}
