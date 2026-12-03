import type { Db, Filter, ObjectId } from "mongodb";
import { entries, type EntryDoc } from "./db";
import { candidateFilter, rank, revealsContact, type Ranked } from "./match";
import { publicCard } from "./schema";
import { sendMatchEmail } from "./notify";

export type SavedEntry = EntryDoc & { _id: ObjectId };
type Candidate = Pick<SavedEntry, "_id" | "name" | "contact" | "email" | "me" | "twin">;

const PROJECTION = { name: 1, contact: 1, email: 1, me: 1, twin: 1 } as const;
const CANDIDATE_LIMIT = 400;

export async function findMatches(db: Db, self: SavedEntry): Promise<Ranked<Candidate>[]> {
  const col = entries(db);
  const query = (field: "me" | "twin", card: SavedEntry["me"]) =>
    col
      .find({ _id: { $ne: self._id }, ...candidateFilter(field, card) } as Filter<EntryDoc>, { projection: PROJECTION })
      .limit(CANDIDATE_LIMIT)
      .toArray() as Promise<Candidate[]>;

  // People who fit my card, and people whose card fits me.
  const [fitMine, fitMe] = await Promise.all([query("me", self.twin), query("twin", self.me)]);
  const byId = new Map<string, Candidate>();
  for (const c of [...fitMine, ...fitMe]) byId.set(String(c._id), c);
  return rank(self, [...byId.values()]);
}

export function publicMatch(r: Ranked<Candidate>) {
  return {
    id: String(r.other._id),
    name: r.other.name,
    kind: r.kind,
    forward: Math.round(r.forward * 100),
    backward: Math.round(r.backward * 100),
    fields: r.fields,
    them: publicCard(r.other.me),
    // Contact is only shared when the match is strong, not with everyone browsing.
    contact: revealsContact(r) ? r.other.contact : null,
  };
}

export function publicEntry(e: SavedEntry) {
  return {
    id: String(e._id),
    name: e.name,
    contact: e.contact,
    email: e.email ?? "",
    me: publicCard(e.me),
    twin: publicCard(e.twin),
    createdAt: e.createdAt.toISOString(),
  };
}

/** Email people who asked to be told when someone who fits them shows up. Once per pair. */
export async function notifyMatches(db: Db, self: SavedEntry, ranked: Ranked<Candidate>[]) {
  const col = entries(db);
  for (const r of ranked) {
    if (!r.other.email || !revealsContact(r)) continue;
    const res = await col.updateOne(
      { _id: r.other._id, notifiedOf: { $ne: self._id } },
      { $addToSet: { notifiedOf: self._id } },
    );
    if (res.modifiedCount === 1) await sendMatchEmail(r.other.email, r.other.name);
  }
}
