"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Venn from "./Venn";
import { api, clearToken, getToken, setToken, type EntryResponse, type PublicMatch } from "@/lib/client";
import { MONTHS } from "@/lib/constants";
import type { Card } from "@/lib/schema";

const KIND: Record<PublicMatch["kind"], string> = {
  "two-way": "Two-way match",
  "fits-your-card": "Fits your card",
  "you-fit-theirs": "You fit their card",
  partial: "Close",
};

const joined = (c: Card) => (c.joinMonth ? `${MONTHS[c.joinMonth - 1]} ` : "") + c.joinYear;
const summary = (c: Card) => `${c.age} · ${c.sign} · near ${c.city} · ${c.listens.toLowerCase()} · joined ${joined(c)}`;
const mark = (v: number) => (v >= 1 ? <span className="hit">✓</span> : v > 0 ? <span className="hit">≈</span> : <span className="miss">✕</span>);

export default function MatchesView() {
  const [token, setTok] = useState<string | null>(null);
  const [data, setData] = useState<EntryResponse | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "none" | "error">("loading");
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const [confirming, setConfirming] = useState(false);

  const load = useCallback(async (t: string) => {
    const r = await api<EntryResponse>("/api/entries", { token: t });
    if (r.ok && r.data) {
      setData(r.data);
      setState("ready");
    } else if (r.status === 404) {
      clearToken();
      setState("none");
    } else {
      setError(r.error ?? "Couldn't load your matches.");
      setState((s) => (s === "ready" ? s : "error"));
    }
  }, []);

  useEffect(() => {
    // A private link (#t=…) restores the card on a new device.
    const m = location.hash.match(/^#t=([\w-]{20,100})$/);
    if (m) {
      setToken(m[1]);
      history.replaceState(null, "", location.pathname);
    }
    const t = getToken();
    if (!t) return setState("none");
    setTok(t);
    load(t);
    const onVis = () => document.visibilityState === "visible" && load(t);
    document.addEventListener("visibilitychange", onVis);
    const timer = setInterval(() => document.visibilityState === "visible" && load(t), 60_000);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      clearInterval(timer);
    };
  }, [load]);

  async function copy(text: string, done: string) {
    try {
      await navigator.clipboard.writeText(text);
      setNote(done);
    } catch {
      setNote("Copy didn't work. Select the link and copy it.");
    }
  }

  async function remove() {
    if (!token) return;
    const r = await api("/api/entries", { method: "DELETE", token });
    if (r.ok || r.status === 404) {
      clearToken();
      setData(null);
      setState("none");
    } else setNote(r.error ?? "Couldn't remove it. Try again.");
  }

  if (state === "loading") return <p className="empty">Loading your matches…</p>;
  if (state === "none")
    return (
      <div className="empty">
        <p>No card from this browser yet.</p>
        <Link className="btn" href="/">Post your card</Link>
      </div>
    );
  if (state === "error" || !data)
    return (
      <div className="empty">
        <p>{error}</p>
        <button className="btn" onClick={() => token && load(token)}>Try again</button>
      </div>
    );

  const { entry, matches } = data;
  const site = typeof location !== "undefined" ? location.origin : "";
  const shareText = `Got your Spotify Wrapped Audio Twin card? Post it and find the real person: ${site}`;
  const privateLink = `${site}/me#t=${token}`;

  return (
    <>
      <section className="mine">
        <div>
          <p className="l">Your card is looking for</p>
          <p>{summary(entry.twin)}</p>
        </div>
        <div>
          <p className="l">Your twin will see</p>
          <p>{summary(entry.me)}</p>
        </div>
        <div className="tools">
          <Link className="ghost" href="/">Edit my card</Link>
          {confirming ? (
            <>
              <button className="ghost danger" onClick={remove}>Yes, remove it</button>
              <button className="ghost" onClick={() => setConfirming(false)}>Keep it</button>
            </>
          ) : (
            <button className="ghost" onClick={() => setConfirming(true)}>Remove my card</button>
          )}
        </div>
      </section>

      <div className="head">
        <h2>{matches.length ? `${matches.length} possible twin${matches.length > 1 ? "s" : ""}` : "No twin yet"}</h2>
        <button className="ghost" onClick={() => token && load(token)}>Refresh</button>
      </div>

      {matches.length === 0 ? (
        <div className="empty">
          <p>Your twin hasn&rsquo;t posted yet. The more people post, the faster you find them. Share it:</p>
          <div className="tools center">
            <a className="btn" href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a className="ghost" href={`https://x.com/intent/post?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer">Post on X</a>
            <button className="ghost" onClick={() => copy(shareText, "Copied. Paste it anywhere.")}>Copy</button>
          </div>
          {entry.email ? <p className="fine">We&rsquo;ll email {entry.email} when a strong match shows up.</p> : null}
        </div>
      ) : (
        <div className="matches">
          {matches.map((m) => {
            const rows: [string, string, string, number][] = [
              ["Near", entry.twin.city, m.them.city, m.fields.city],
              ["Age", String(entry.twin.age), String(m.them.age), m.fields.age],
              ["Star sign", entry.twin.sign, m.them.sign, m.fields.sign],
              ["Listens", entry.twin.listens, m.them.listens, m.fields.listens],
              ["Joined", joined(entry.twin), joined(m.them), m.fields.joined],
            ];
            return (
              <article className="match" key={m.id}>
                <Venn score={Math.max(m.forward, m.backward)} />
                <div>
                  <h3>
                    {m.name}
                    <span className={`tag${m.kind === "two-way" ? "" : " one"}`}>{KIND[m.kind]}</span>
                  </h3>
                  <p className="who">
                    Your card vs them <b>{m.forward}%</b> · Their card vs you <b>{m.backward}%</b>
                  </p>
                  <p className="reach">
                    {m.contact ? <>Reach them: <b>{m.contact}</b></> : "Their contact shows once the match reaches 80%."}
                  </p>
                  <div className="scroll">
                    <table className="stack">
                      <thead><tr><th>Detail</th><th>Your card says</th><th>They say</th><th>Match</th></tr></thead>
                      <tbody>
                        {rows.map(([k, a, b, v]) => (
                          <tr key={k}><td className="k" data-l="Detail">{k}</td><td data-l="Your card says">{a}</td><td data-l="They say">{b}</td><td data-l="Match">{mark(v)}</td></tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <section className="private">
        <h3>Open this on another device</h3>
        <p>This private link is the key to your card. Anyone with it can edit or remove your card, so keep it to yourself.</p>
        <div className="tools">
          <button className="ghost" onClick={() => copy(privateLink, "Private link copied.")}>Copy my private link</button>
        </div>
      </section>
      <p className="status" role="status" aria-live="polite">{note}</p>
    </>
  );
}
