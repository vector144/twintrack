import { NextResponse } from "next/server";
import { entries, getDb } from "@/lib/db";
import { handle } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

let cached: { at: number; cards: number } | null = null;

export const GET = handle(async () => {
  if (!cached || Date.now() - cached.at > 60_000) {
    const db = await getDb();
    cached = { at: Date.now(), cards: await entries(db).estimatedDocumentCount() };
  }
  return NextResponse.json({ cards: cached.cards }, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
});
