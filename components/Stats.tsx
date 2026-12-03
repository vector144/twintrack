"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/client";

export default function Stats() {
  const [cards, setCards] = useState<number | null>(null);
  useEffect(() => {
    api<{ cards: number }>("/api/stats").then((r) => r.data && setCards(r.data.cards));
  }, []);
  if (cards === null) return null;
  return (
    <p className="stat">
      <b>{cards.toLocaleString()}</b> cards posted so far
    </p>
  );
}
