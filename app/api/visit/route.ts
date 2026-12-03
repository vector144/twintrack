import { NextResponse, type NextRequest } from "next/server";
import { bump } from "@/lib/counters";
import { getDb } from "@/lib/db";
import { handle, ipHash, rateLimit } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Counts a unique visitor. The browser calls this once (it remembers it has); the IP limit stops inflation. */
export const POST = handle(async (req: NextRequest) => {
  const db = await getDb();
  if (await rateLimit(db, `visit:${ipHash(req)}`, 1, 86400)) await bump(db, "visitors");
  return new NextResponse(null, { status: 204, headers: { "Cache-Control": "no-store" } });
});
