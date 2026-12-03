import { NextResponse } from "next/server";
import { readCounters } from "@/lib/counters";
import { entries, getDb } from "@/lib/db";
import { handle } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Stats = { cards: number; visitors: number; pairs: number };
let cached: { at: number; stats: Stats } | null = null;

/** Real numbers only, cached for a minute. */
export const GET = handle(async () => {
  if (!cached || Date.now() - cached.at > 60_000) {
    const db = await getDb();
    const [cards, c] = await Promise.all([entries(db).estimatedDocumentCount(), readCounters(db)]);
    cached = { at: Date.now(), stats: { cards, ...c } };
  }
  return NextResponse.json(cached.stats, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
});
