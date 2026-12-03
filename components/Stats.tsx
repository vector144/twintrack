"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/client";

export default function Stats() {
  const [cards, setCards] = useState<number | null>(null);
  useEffect(() => {
    api<{ cards?: unknown }>("/api/stats").then((r) => {
      const n = r.ok ? r.data?.cards : null;
      if (typeof n === "number" && Number.isFinite(n)) setCards(n);
    });
  }, []);
  if (cards === null || cards < 1) return null;
  return (
    <p className="stat">
      <b>{cards.toLocaleString("en")}</b> cards posted so far
    </p>
  );
}
