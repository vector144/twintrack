import type { Db } from "mongodb";

type Counter = { _id: string; n: number };

/** Real, monotonic site counters (visitors, two-way pairs found). */
export const counters = (db: Db) => db.collection<Counter>("counters");

export async function bump(db: Db, id: "visitors" | "pairs", by = 1) {
  if (by <= 0) return;
  await counters(db).updateOne({ _id: id }, { $inc: { n: by } }, { upsert: true });
}

export async function readCounters(db: Db) {
  const docs = await counters(db).find({ _id: { $in: ["visitors", "pairs"] } }).toArray();
  const get = (id: string) => docs.find((d) => d._id === id)?.n ?? 0;
  return { visitors: get("visitors"), pairs: get("pairs") };
}
