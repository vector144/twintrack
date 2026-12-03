import { DRAFT_KEY, TOKEN_KEY } from "./constants";
import type { Card } from "./schema";
import type { Socials } from "./socials";

/** Form state: everything is a string while the person types. */
export type Draft = { age: string; sign: string; city: string; listens: string; joinMonth: string; joinYear: string };

export type PublicMatch = {
  id: string;
  name: string;
  kind: "two-way" | "fits-your-card" | "you-fit-theirs" | "partial";
  forward: number;
  backward: number;
  fields: { city: number; age: number; sign: number; listens: number; joined: number };
  them: Card;
  sharesSocials: boolean;
  socials: Socials | null;
};

export type PublicEntry = { id: string; name: string; socials: Socials; email: string; me: Card; twin: Card; createdAt: string };
export type EntryResponse = { entry: PublicEntry; matches: PublicMatch[]; token?: string };

export const emptyDraft = (): Draft => ({ age: "", sign: "", city: "", listens: "", joinMonth: "", joinYear: "" });

export const cardToDraft = (c: Partial<Card>, base: Draft = emptyDraft()): Draft => ({
  age: c.age != null ? String(c.age) : base.age,
  sign: c.sign ?? base.sign,
  city: c.city ?? base.city,
  listens: c.listens ?? base.listens,
  joinMonth: c.joinMonth != null ? String(c.joinMonth) : base.joinMonth,
  joinYear: c.joinYear != null ? String(c.joinYear) : base.joinYear,
});

/** Returns a Card, or a message naming the first missing field. */
export function draftToCard(d: Draft, who: string): Card | string {
  const age = Number(d.age);
  if (!d.city.trim()) return `Add the city ${who}.`;
  if (!Number.isInteger(age) || age < 13 || age > 100) return `Add the age ${who}.`;
  if (!d.sign) return `Pick the star sign ${who}.`;
  if (!d.listens) return `Pick when ${who === "on their card" ? "they usually listen" : "you usually listen"}.`;
  if (!d.joinYear) return `Pick the year joined ${who}.`;
  return {
    age,
    sign: d.sign as Card["sign"],
    city: d.city.trim(),
    listens: d.listens as Card["listens"],
    joinMonth: d.joinMonth ? Number(d.joinMonth) : null,
    joinYear: Number(d.joinYear),
  };
}

const store = {
  get: (k: string) => {
    try { return localStorage.getItem(k); } catch { return null; }
  },
  set: (k: string, v: string) => {
    try { localStorage.setItem(k, v); } catch { /* private mode */ }
  },
  del: (k: string) => {
    try { localStorage.removeItem(k); } catch { /* private mode */ }
  },
};

export const getToken = () => store.get(TOKEN_KEY);
export const setToken = (t: string) => store.set(TOKEN_KEY, t);
export const clearToken = () => store.del(TOKEN_KEY);

export type SavedDraft = { twin: Draft; me: Draft; name: string; socials?: Socials; email: string };
export const loadDraft = (): SavedDraft | null => {
  try { return JSON.parse(store.get(DRAFT_KEY) || "null"); } catch { return null; }
};
export const saveDraft = (d: SavedDraft) => store.set(DRAFT_KEY, JSON.stringify(d));
export const clearDraft = () => store.del(DRAFT_KEY);

export async function api<T>(path: string, init: RequestInit & { token?: string | null } = {}) {
  const { token, headers, ...rest } = init;
  try {
    const res = await fetch(path, {
      ...rest,
      headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), ...headers },
      cache: "no-store",
    });
    const data = res.status === 204 ? null : await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data: data as T | null, error: (data as { error?: string } | null)?.error };
  } catch {
    return { ok: false, status: 0, data: null as T | null, error: "You seem to be offline. Try again." };
  }
}
