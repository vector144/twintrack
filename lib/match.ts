import type { StoredCard } from "./schema";

export type FieldScores = { city: number; age: number; sign: number; listens: number; joined: number };
export type MatchKind = "two-way" | "fits-your-card" | "you-fit-theirs" | "partial";

export const MATCH = 0.7;  // a card "fits" a person at 70%+
export const STRONG = 0.8; // contact is revealed at 80%+ in either direction
export const SHOW = 0.6;   // weaker results are not shown at all

/** How well a person's own details fit what an Audio Twin card says about them. */
export function fieldScores(card: StoredCard, person: StoredCard): FieldScores {
  const ageGap = Math.abs(card.age - person.age);
  return {
    // Wrapped says "located close to", so a same-country hit still counts for something.
    city: card.cityKey && card.cityKey === person.cityKey ? 1
      : card.countryKey && card.countryKey === person.countryKey ? 0.5 : 0,
    // Age can tick over between the card and today.
    age: ageGap === 0 ? 1 : ageGap === 1 ? 0.6 : 0,
    sign: card.sign === person.sign ? 1 : 0,
    listens: card.listens === person.listens ? 1 : 0,
    joined: card.joinYear !== person.joinYear ? 0
      : card.joinMonth && person.joinMonth ? (card.joinMonth === person.joinMonth ? 1 : 0.4) : 0.8,
  };
}

export const total = (f: FieldScores) => (f.city + f.age + f.sign + f.listens + f.joined) / 5;

export function classify(forward: number, backward: number): MatchKind {
  if (forward >= MATCH && backward >= MATCH) return "two-way";
  if (forward >= MATCH) return "fits-your-card";
  if (backward >= MATCH) return "you-fit-theirs";
  return "partial";
}

/**
 * Mongo filter for candidates whose `field` card could fit `card`.
 * Uses the indexes on cityKey and (sign, age), so it stays fast with many entries.
 */
export function candidateFilter(field: "me" | "twin", card: StoredCard) {
  return {
    $or: [
      { [`${field}.cityKey`]: card.cityKey },
      { [`${field}.sign`]: card.sign, [`${field}.age`]: { $gte: card.age - 1, $lte: card.age + 1 } },
    ],
  };
}

type Side = { me: StoredCard; twin: StoredCard };

export type Ranked<T> = { other: T; forward: number; backward: number; fields: FieldScores; kind: MatchKind };

/** forward: my card vs their details. backward: their card vs my details. */
export function rank<T extends Side>(self: Side, others: T[], limit = 20): Ranked<T>[] {
  return others
    .map((other) => {
      const fields = fieldScores(self.twin, other.me);
      const forward = total(fields);
      const backward = total(fieldScores(other.twin, self.me));
      return { other, forward, backward, fields, kind: classify(forward, backward) };
    })
    .filter((r) => Math.max(r.forward, r.backward) >= SHOW)
    .sort((a, b) => b.forward + b.backward + Math.max(b.forward, b.backward) - (a.forward + a.backward + Math.max(a.forward, a.backward)))
    .slice(0, limit);
}

export const revealsContact = (r: { forward: number; backward: number; kind: MatchKind }) =>
  r.kind === "two-way" || Math.max(r.forward, r.backward) >= STRONG;
