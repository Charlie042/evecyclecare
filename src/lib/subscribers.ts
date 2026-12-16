import { randomBytes } from "crypto";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { neon } from "@neondatabase/serverless";

export const CONSENT_VERSION = "waitlist-v1";
export const WAITLIST_CAPACITY = 100;

/** Spots left before the waitlist is full (counts down from WAITLIST_CAPACITY). */
export function remainingWaitlistSpots(subscriberCount: number): number {
  return Math.max(0, WAITLIST_CAPACITY - subscriberCount);
}

export type Subscriber = {
  email: string;
  consentedAt: string;
  consentVersion: string;
  source: string;
  unsubToken: string;
  unsubscribedAt: string | null;
  createdAt: string;
};

type UpsertResult = {
  subscriber: Subscriber;
  created: boolean;
};

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "subscribers.json");

function newUnsubToken() {
  return randomBytes(24).toString("hex");
}

function hasDatabase() {
  return Boolean(process.env.DATABASE_URL?.trim());
}

function sqlClient() {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) throw new Error("DATABASE_URL is not set.");
  return neon(url);
}

async function readLocal(): Promise<Subscriber[]> {
  try {
    const raw = await readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as Subscriber[]) : [];
  } catch {
    return [];
  }
}

async function writeLocal(rows: Subscriber[]) {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(rows, null, 2), "utf8");
}

async function upsertLocal(email: string): Promise<UpsertResult> {
  const rows = await readLocal();
  const existing = rows.find((row) => row.email === email);
  const now = new Date().toISOString();

  if (existing) {
    existing.consentedAt = now;
    existing.consentVersion = CONSENT_VERSION;
    existing.unsubscribedAt = null;
    existing.source = "waitlist";
    if (!existing.unsubToken) existing.unsubToken = newUnsubToken();
    await writeLocal(rows);
    return { subscriber: existing, created: false };
  }

  const subscriber: Subscriber = {
    email,
    consentedAt: now,
    consentVersion: CONSENT_VERSION,
    source: "waitlist",
    unsubToken: newUnsubToken(),
    unsubscribedAt: null,
    createdAt: now,
  };
  rows.push(subscriber);
  await writeLocal(rows);
  return { subscriber, created: true };
}

async function upsertDb(email: string): Promise<UpsertResult> {
  const sql = sqlClient();
  const existing = await sql`
    SELECT
      email,
      consented_at AS "consentedAt",
      consent_version AS "consentVersion",
      source,
      unsub_token AS "unsubToken",
      unsubscribed_at AS "unsubscribedAt",
      created_at AS "createdAt"
    FROM subscribers
    WHERE email = ${email}
    LIMIT 1
  `;

  if (existing[0]) {
    const rows = await sql`
      UPDATE subscribers
      SET
        consented_at = NOW(),
        consent_version = ${CONSENT_VERSION},
        source = 'waitlist',
        unsubscribed_at = NULL,
        updated_at = NOW()
      WHERE email = ${email}
      RETURNING
        email,
        consented_at AS "consentedAt",
        consent_version AS "consentVersion",
        source,
        unsub_token AS "unsubToken",
        unsubscribed_at AS "unsubscribedAt",
        created_at AS "createdAt"
    `;
    return { subscriber: rows[0] as Subscriber, created: false };
  }

  const token = newUnsubToken();
  const rows = await sql`
    INSERT INTO subscribers (
      email, consented_at, consent_version, source, unsub_token
    ) VALUES (
      ${email}, NOW(), ${CONSENT_VERSION}, 'waitlist', ${token}
    )
    RETURNING
      email,
      consented_at AS "consentedAt",
      consent_version AS "consentVersion",
      source,
      unsub_token AS "unsubToken",
      unsubscribed_at AS "unsubscribedAt",
      created_at AS "createdAt"
  `;
  return { subscriber: rows[0] as Subscriber, created: true };
}

export async function upsertSubscriber(email: string): Promise<UpsertResult> {
  if (hasDatabase()) return upsertDb(email);
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "DATABASE_URL is not set. Add a Neon/Postgres DATABASE_URL on Vercel.",
    );
  }
  return upsertLocal(email);
}

export async function countActiveSubscribers(): Promise<number> {
  try {
    if (hasDatabase()) {
      const sql = sqlClient();
      const rows = await sql`
        SELECT COUNT(*)::int AS count
        FROM subscribers
        WHERE unsubscribed_at IS NULL
      `;
      return Number(rows[0]?.count ?? 0);
    }
    const rows = await readLocal();
    return rows.filter((row) => !row.unsubscribedAt).length;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    // Most common: DATABASE_URL is set but sql/schema.sql was never run.
    if (/relation ["']?subscribers["']? does not exist/i.test(message)) {
      console.error(
        "[subscribers] Table missing. Run sql/schema.sql in your Neon SQL Editor, then restart the app.",
      );
    } else {
      console.error("[subscribers] count failed:", message);
    }
    return 0;
  }
}

export async function unsubscribeByToken(
  token: string,
): Promise<{ ok: boolean; email?: string; already?: boolean }> {
  const clean = token.trim();
  if (!clean) return { ok: false };

  if (hasDatabase()) {
    const sql = sqlClient();
    const existing = await sql`
      SELECT email, unsubscribed_at AS "unsubscribedAt"
      FROM subscribers
      WHERE unsub_token = ${clean}
      LIMIT 1
    `;
    if (!existing[0]) return { ok: false };
    if (existing[0].unsubscribedAt) {
      return { ok: true, email: String(existing[0].email), already: true };
    }
    await sql`
      UPDATE subscribers
      SET unsubscribed_at = NOW(), updated_at = NOW()
      WHERE unsub_token = ${clean}
    `;
    return { ok: true, email: String(existing[0].email), already: false };
  }

  const rows = await readLocal();
  const found = rows.find((row) => row.unsubToken === clean);
  if (!found) return { ok: false };
  if (found.unsubscribedAt) {
    return { ok: true, email: found.email, already: true };
  }
  found.unsubscribedAt = new Date().toISOString();
  await writeLocal(rows);
  return { ok: true, email: found.email, already: false };
}

export function unsubscribeUrl(siteUrl: string, token: string) {
  return `${siteUrl.replace(/\/$/, "")}/unsubscribe?token=${encodeURIComponent(token)}`;
}
