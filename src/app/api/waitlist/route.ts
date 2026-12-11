import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import {
  publicWelcomeEmailError,
  sendWelcomeEmail,
} from "@/lib/send-welcome-email";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "waitlist.json");

type WaitlistEntry = {
  email: string;
  createdAt: string;
};

async function readWaitlist(): Promise<WaitlistEntry[]> {
  try {
    const raw = await readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as WaitlistEntry[]) : [];
  } catch {
    return [];
  }
}

/** Best-effort local save. On Vercel the filesystem is read-only, so this may no-op. */
async function saveWaitlistEmail(email: string): Promise<void> {
  try {
    const existing = await readWaitlist();
    if (existing.some((entry) => entry.email === email)) return;

    existing.push({ email, createdAt: new Date().toISOString() });
    await mkdir(DATA_DIR, { recursive: true });
    await writeFile(DATA_FILE, JSON.stringify(existing, null, 2), "utf8");
  } catch (err) {
    console.warn(
      "[waitlist] Could not persist to data/waitlist.json (expected on Vercel):",
      err instanceof Error ? err.message : err,
    );
  }
}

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

    await saveWaitlistEmail(email);

    try {
      await sendWelcomeEmail(email);
    } catch (err) {
      const detail =
        err instanceof Error ? err.message : "Could not send the welcome email.";
      console.error("[waitlist] welcome email failed:", detail);
      const { error, code } = publicWelcomeEmailError(detail);
      return NextResponse.json({ ok: false, error, code }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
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
