"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/client";

type S = { cards: number; visitors: number; pairs: number };
const SEEN = "tt_seen";

// Each number only shows once it's big enough to mean something. Never padded.
const MIN = { visitors: 100, cards: 20, pairs: 1 };

export default function Stats() {
  const [s, setS] = useState<S | null>(null);

  useEffect(() => {
    try {
      if (!localStorage.getItem(SEEN)) {
        localStorage.setItem(SEEN, "1");
        fetch("/api/visit", { method: "POST" }).catch(() => {});
      }
    } catch { /* private mode: skip counting */ }
    api<Partial<S>>("/api/stats").then((r) => {
      const d = r.ok ? r.data : null;
      const n = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);
      if (d) setS({ cards: n(d.cards), visitors: n(d.visitors), pairs: n(d.pairs) });
    });
  }, []);

  if (!s) return null;
  const items: [number, string][] = [];
  if (s.visitors >= MIN.visitors) items.push([s.visitors, "people visited"]);
  if (s.cards >= MIN.cards) items.push([s.cards, "cards posted"]);
  if (s.pairs >= MIN.pairs) items.push([s.pairs, s.pairs === 1 ? "pair of twins found each other" : "pairs of twins found each other"]);

  if (!items.length)
    return (
      <p className="stat live">
        <span className="pulse" aria-hidden="true" />
        Just launched. Post now and you&rsquo;ll be first in line when your twin arrives.
      </p>
    );
  return (
    <p className="stat live">
      <span className="pulse" aria-hidden="true" />
      {items.map(([n, label], i) => (
        <span key={label} className="si">
          <b>{n.toLocaleString("en")}</b> {label}
          {i < items.length - 1 ? <span className="sep" aria-hidden="true"> · </span> : null}
        </span>
      ))}
    </p>
  );
}
