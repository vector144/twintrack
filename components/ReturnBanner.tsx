"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api, getToken, type EntryResponse } from "@/lib/client";

/** Shown on the home page to someone who already posted from this browser. */
export default function ReturnBanner() {
  const [info, setInfo] = useState<{ name: string; total: number; strong: number } | null>(null);

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    api<EntryResponse>("/api/entries", { token }).then((r) => {
      if (!r.ok || !r.data) return;
      const ms = r.data.matches;
      setInfo({ name: r.data.entry.name, total: ms.length, strong: ms.filter((m) => m.kind === "two-way").length });
    });
  }, []);

  if (!info) return null;
  const text =
    info.strong > 0
      ? `${info.strong} two-way match${info.strong > 1 ? "es" : ""} waiting for you`
      : info.total > 0
        ? `${info.total} possible twin${info.total > 1 ? "s" : ""} so far`
        : "No twin yet. We keep checking as people post.";
  return (
    <Link href="/me" className={`welcome${info.strong ? " hot" : ""}`}>
      <span>
        <small>Welcome back, {info.name}</small>
        <b>{text}</b>
      </span>
      <span className="arrow" aria-hidden="true">→</span>
    </Link>
  );
}
