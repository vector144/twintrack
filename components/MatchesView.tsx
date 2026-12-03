"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Venn from "./Venn";
import SocialIcon from "./SocialIcon";
import { PLATFORMS, SOCIALS, hasSocials, type Socials } from "@/lib/socials";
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

const HELLO = "Hey! I think you're my Spotify Wrapped Audio Twin. Found you on Twintrack. What have you been listening to lately?";

function Connect({ socials, onCopy }: { socials: Socials; onCopy: (text: string, done: string) => void }) {
  return (
    <div className="reachBox">
      <div className="sbtns">
        {SOCIALS.filter((k) => socials[k]).map((k) => {
          const u = socials[k] as string;
          const url = PLATFORMS[k].url(u);
          const inner = (
            <>
              <SocialIcon name={k} />
              <span>
                {PLATFORMS[k].action}
                <small>{k === "spotify" ? "Spotify profile" : `@${u}`}</small>
              </span>
            </>
          );
          return url ? (
            <a key={k} className="sbtn" href={url} target="_blank" rel="noopener noreferrer">{inner}</a>
          ) : (
            <button key={k} type="button" className="sbtn" onClick={() => onCopy(u, `Discord username ${u} copied.`)}>{inner}</button>
          );
        })}
      </div>
      <button type="button" className="linkish" onClick={() => onCopy(HELLO, "Opening message copied. Paste it in your DM.")}>
        Copy an opening message
      </button>
    </div>
  );
}

export default function MatchesView() {
  const [token, setTok] = useState<string | null>(null);
  const [data, setData] = useState<EntryResponse | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "none" | "error">("loading");
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [justPosted, setJustPosted] = useState(false);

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
    if (location.hash === "#new") {
      setJustPosted(true);
      window.scrollTo(0, 0);
      history.replaceState(null, "", location.pathname);
    }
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

  const saveBox = (
    <section className={`private${justPosted ? " first" : ""}`}>
      <h3>{justPosted ? "Your card is live. Save your way back" : "Open this on another device"}</h3>
      <p>
        This page remembers you in this browser. To check back from another phone or browser, or if you clear your history,
        use your private link. Anyone with it can edit or remove your card, so keep it to yourself.
      </p>
      <div className="tools">
        <button className="btn" onClick={() => copy(privateLink, "Private link copied. Save it in your notes.")}>Copy my private link</button>
        {entry.email ? null : <Link className="ghost" href="/">Add email alerts</Link>}
      </div>
      {entry.email ? <p className="fine">We&rsquo;ll also email {entry.email} when a strong match posts.</p> : null}
    </section>
  );

  return (
    <>
      {justPosted ? saveBox : null}
      <section className="mine">
        <div>
          <p className="l">Your card is looking for</p>
          <p>{summary(entry.twin)}</p>
        </div>
        <div>
          <p className="l">Your twin will see</p>
          <p>{summary(entry.me)}</p>
        </div>
        <div>
          <p className="l">Ways to connect</p>
          <p>
            {hasSocials(entry.socials)
              ? SOCIALS.filter((k) => entry.socials[k]).map((k) => PLATFORMS[k].label).join(", ")
              : <>None yet. <Link href="/">Add your socials</Link> so your twin can reach you.</>}
          </p>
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
                  {m.socials ? (
                    <Connect socials={m.socials} onCopy={copy} />
                  ) : (
                    <p className="reach">
                      {m.sharesSocials
                        ? "They shared ways to connect. They unlock when the match reaches 80%."
                        : "They didn't share any socials. Make sure yours are added so they can reach you."}
                    </p>
                  )}
                  <ul className="cmp">
                    {rows.map(([k, a, b, v]) => (
                      <li key={k} className={v >= 1 ? "hit" : v > 0 ? "near" : "miss"}>
                        <span className="mk" aria-label={v >= 1 ? "Matches" : v > 0 ? "Close" : "Different"}>{v >= 1 ? "✓" : v > 0 ? "≈" : "✕"}</span>
                        <span className="ck">{k}</span>
                        <span className="cv">{a === b ? a : <>{a} <em>· they say {b}</em></>}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {justPosted ? null : saveBox}
      <p className="status" role="status" aria-live="polite">{note}</p>
    </>
  );
}
