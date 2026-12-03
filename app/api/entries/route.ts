import { NextResponse, type NextRequest } from "next/server";
import { bump } from "@/lib/counters";
import { entries, getDb, type EntryDoc } from "@/lib/db";
import { bearer, fail, handle, ipHash, newToken, rateLimit, sha256 } from "@/lib/http";
import { entryInputSchema, toStored } from "@/lib/schema";
import { findMatches, publicEntry, publicMatch, type SavedEntry } from "@/lib/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };

async function parseInput(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = entryInputSchema.safeParse(body);
  if (parsed.success) return { data: parsed.data };
  const issue = parsed.error.issues[0];
  const msg = issue?.path[0] === "socials" ? `Check your socials: ${issue.message}.` : `Check ${issue?.path.join(".") || "the form"}: ${issue?.message ?? "invalid"}`;
  return { error: fail(400, msg) };
}

async function findByToken(req: NextRequest) {
  const token = bearer(req);
  if (!token) return null;
  const db = await getDb();
  const doc = (await entries(db).findOne({ tokenHash: sha256(token) })) as SavedEntry | null;
  return doc ? { db, doc } : null;
}

async function respond(db: Awaited<ReturnType<typeof getDb>>, self: SavedEntry, status = 200, extra: Record<string, unknown> = {}) {
  const ranked = await findMatches(db, self);
  // A new card that completes two-way matches means those twins just found each other.
  if (status === 201) await bump(db, "pairs", ranked.filter((r) => r.kind === "two-way").length);
  return NextResponse.json({ ...extra, entry: publicEntry(self), matches: ranked.map(publicMatch) }, { status, headers: noStore });
}

/** Post a new card. Returns a private token: the only key to edit or delete it. */
export const POST = handle(async (req: NextRequest) => {
  const input = await parseInput(req);
  if (input.error) return input.error;
  const db = await getDb();
  const ip = ipHash(req);
  if (!(await rateLimit(db, `post:${ip}`, 5, 3600))) return fail(429, "Too many cards from your network. Try again in an hour.");

  const { name, socials, me, twin } = input.data;
  const token = newToken();
  const now = new Date();
  const doc: EntryDoc = {
    tokenHash: sha256(token),
    name,
    socials,
    me: toStored(me),
    twin: toStored(twin),
    ipHash: ip,
    createdAt: now,
    updatedAt: now,
  };
  const { insertedId } = await entries(db).insertOne(doc);
  return respond(db, { ...doc, _id: insertedId }, 201, { token });
});

/** Your card and your matches. */
export const GET = handle(async (req: NextRequest) => {
  const found = await findByToken(req);
  if (!found) return fail(404, "We couldn't find your card.");
  if (!(await rateLimit(found.db, `get:${ipHash(req)}`, 240, 3600))) return fail(429, "Slow down a little, then refresh.");
  return respond(found.db, found.doc);
});

/** Update your card. */
export const PATCH = handle(async (req: NextRequest) => {
  const found = await findByToken(req);
  if (!found) return fail(404, "We couldn't find your card.");
  const input = await parseInput(req);
  if (input.error) return input.error;
  if (!(await rateLimit(found.db, `patch:${ipHash(req)}`, 30, 3600))) return fail(429, "Too many edits. Try again later.");
  const { name, socials, me, twin } = input.data;
  const set = { name, socials, me: toStored(me), twin: toStored(twin), updatedAt: new Date() };
  await entries(found.db).updateOne({ _id: found.doc._id }, { $set: set });
  return respond(found.db, { ...found.doc, ...set });
});

/** Remove your card for good. */
export const DELETE = handle(async (req: NextRequest) => {
  const found = await findByToken(req);
  if (!found) return fail(404, "We couldn't find your card.");
  await entries(found.db).deleteOne({ _id: found.doc._id });
  return new NextResponse(null, { status: 204, headers: noStore });
});
