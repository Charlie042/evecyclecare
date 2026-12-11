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

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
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

  const existing = await readWaitlist();
  const alreadyJoined = existing.some((entry) => entry.email === email);

  if (!alreadyJoined) {
    await mkdir(DATA_DIR, { recursive: true });
    existing.push({ email, createdAt: new Date().toISOString() });
    await writeFile(DATA_FILE, JSON.stringify(existing, null, 2), "utf8");
  }

  try {
    await sendWelcomeEmail(email);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Could not send the welcome email.";
    console.error("[waitlist] welcome email failed:", message);
    // Keep signup saved; show a short message (full Zoho detail stays in logs).
    return NextResponse.json(
      {
        ok: false,
        error:
          "We saved your email, but the welcome note could not be sent. Please try again in a moment.",
      },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
