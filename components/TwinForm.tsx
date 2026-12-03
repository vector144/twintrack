"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import CardFields from "./CardFields";
import {
  api, cardToDraft, clearDraft, draftToCard, emptyDraft, getToken, loadDraft, saveDraft, setToken, clearToken,
  type EntryResponse,
} from "@/lib/client";

export default function TwinForm() {
  const router = useRouter();
  const [twin, setTwin] = useState(emptyDraft);
  const [me, setMe] = useState(emptyDraft);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const ready = useRef(false);

  // Restore a draft, or load the card already posted from this browser.
  useEffect(() => {
    const d = loadDraft();
    if (d) {
      setTwin({ ...emptyDraft(), ...d.twin });
      setMe({ ...emptyDraft(), ...d.me });
      setName(d.name ?? "");
      setContact(d.contact ?? "");
      setEmail(d.email ?? "");
    }
    const token = getToken();
    if (token) {
      api<EntryResponse>("/api/entries", { token }).then((r) => {
        if (r.ok && r.data) {
          const e = r.data.entry;
          setTwin(cardToDraft(e.twin));
          setMe(cardToDraft(e.me));
          setName(e.name);
          setContact(e.contact);
          setEmail(e.email);
          setEditing(true);
        } else if (r.status === 404) clearToken();
      });
    }
    ready.current = true;
  }, []);

  useEffect(() => {
    if (ready.current && !editing) saveDraft({ twin, me, name, contact, email });
  }, [twin, me, name, contact, email, editing]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    const t = draftToCard(twin, "on their card");
    if (typeof t === "string") return setMsg(t);
    const m = draftToCard(me, "about you");
    if (typeof m === "string") return setMsg(m);
    if (!name.trim()) return setMsg("Add a display name.");
    if (contact.trim().length < 2) return setMsg("Add how your twin can reach you, like an Instagram handle.");

    setBusy(true);
    setMsg(editing ? "Saving…" : "Posting your card…");
    const token = getToken();
    const res = await api<EntryResponse>("/api/entries", {
      method: editing && token ? "PATCH" : "POST",
      token: editing ? token : null,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), contact: contact.trim(), email: email.trim(), me: m, twin: t }),
    });
    setBusy(false);
    if (!res.ok || !res.data) return setMsg(res.error ?? "Couldn't save. Try again.");
    if (res.data.token) setToken(res.data.token);
    clearDraft();
    router.push("/me");
  }

  return (
    <form onSubmit={submit} noValidate>
      {editing && <p className="editing">You already posted a card from this browser. Changes here update it.</p>}
      <div className="pair">
        <section className="card twin" aria-labelledby="tH">
          <h3 id="tH">Their card says</h3>
          <p className="sub">Copy the details from your Audio Twin card.</p>
          <CardFields id="t" value={twin} onChange={setTwin} cityHint="Kuala Lumpur, Malaysia" />
        </section>
        <svg className="seam" viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="31" fill="#ff5c39" stroke="#1b1220" strokeWidth="2" />
          <circle cx="25" cy="32" r="14" fill="none" stroke="#1b1220" strokeWidth="3" />
          <circle cx="39" cy="32" r="14" fill="none" stroke="#1b1220" strokeWidth="3" />
        </svg>
        <section className="card me" aria-labelledby="mH">
          <h3 id="mH">About you</h3>
          <p className="sub">What your twin&rsquo;s Wrapped card would show about you.</p>
          <CardFields id="m" value={me} onChange={setMe} cityHint="Jodhpur, India" />
          <div className="fields contact">
            <label className="f">
              Display name
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} autoComplete="nickname" />
            </label>
            <label className="f">
              How to reach you
              <input type="text" value={contact} onChange={(e) => setContact(e.target.value)} maxLength={80} placeholder="@instagram" />
            </label>
            <label className="f full">
              Email me when my twin shows up <span className="opt">(optional, never shown)</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={120} autoComplete="email" />
            </label>
          </div>
          <p className="fine">Your handle is only shown to people who match you at 80% or more.</p>
        </section>
      </div>
      <div className="go">
        <button className="btn" type="submit" disabled={busy}>{editing ? "Save and see matches" : "Post my card and find my twin"}</button>
        <p className="status" role="status" aria-live="polite">{msg}</p>
      </div>
    </form>
  );
}
