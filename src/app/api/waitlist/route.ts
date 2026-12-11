import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { sendWelcomeEmail } from "@/lib/send-welcome-email";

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
        { ok: false, error: "Invalid request." },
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
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    await saveWaitlistEmail(email);

    try {
      await sendWelcomeEmail(email);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Could not send the welcome email.";
      console.error("[waitlist] welcome email failed:", message);
      return NextResponse.json(
        {
          ok: false,
          error:
            "We couldn't send the welcome email just now. Please try again in a moment.",
        },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[waitlist] unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
