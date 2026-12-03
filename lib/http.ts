import { createHash, randomBytes } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import type { Db } from "mongodb";
import { ConfigError } from "./db";

export const newToken = () => randomBytes(32).toString("base64url");
export const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

export function bearer(req: NextRequest): string | null {
  const h = req.headers.get("authorization") ?? "";
  const t = h.startsWith("Bearer ") ? h.slice(7).trim() : "";
  return t.length >= 20 && t.length <= 100 ? t : null;
}

export function ipHash(req: NextRequest): string {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  return sha256(`ip:${ip}`).slice(0, 32);
}

export const fail = (status: number, error: string, extra?: Record<string, unknown>) =>
  NextResponse.json({ error, ...extra }, { status, headers: { "Cache-Control": "no-store" } });

/** Fixed-window rate limit stored in Mongo (works across serverless instances). */
export async function rateLimit(db: Db, key: string, limit: number, windowSec: number): Promise<boolean> {
  const bucket = Math.floor(Date.now() / 1000 / windowSec);
  const col = db.collection<{ _id: string; count: number; expiresAt: Date }>("ratelimits");
  const id = `${key}:${windowSec}:${bucket}`;
  const bump = () =>
    col.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date((bucket + 1) * windowSec * 1000) } },
      { upsert: true, returnDocument: "after" },
    );
  let doc;
  try {
    doc = await bump();
  } catch (e) {
    if ((e as { code?: number }).code !== 11000) throw e;
    doc = await bump(); // two first requests raced on the upsert
  }
  return (doc?.count ?? 1) <= limit;
}

/** Wrap a route handler: config errors -> 503, anything else -> 500 (logged). */
export function handle<A extends unknown[]>(fn: (...args: A) => Promise<Response>) {
  return async (...args: A): Promise<Response> => {
    try {
      return await fn(...args);
    } catch (e) {
      if (e instanceof ConfigError) return fail(503, "The site isn't configured yet.");
      console.error(e);
      return fail(500, "Something went wrong. Please try again.");
    }
  };
}
