"use client";

import { FIRST_YEAR, LISTENS, MONTHS, SIGNS } from "@/lib/constants";
import type { Draft } from "@/lib/client";

const YEARS = Array.from({ length: new Date().getFullYear() - FIRST_YEAR + 1 }, (_, i) => new Date().getFullYear() - i);

function Chips({ label, options, value, onPick }: { label: string; options: readonly string[]; value: string; onPick: (v: string) => void }) {
  return (
    <div className="chips" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o} type="button" role="radio" aria-checked={value === o} className="chip" onClick={() => onPick(value === o ? "" : o)}>
          {o}
        </button>
      ))}
    </div>
  );
}

export default function CardFields({ id, value, onChange, cityHint }: { id: string; value: Draft; onChange: (d: Draft) => void; cityHint: string }) {
  const set = (k: keyof Draft) => (v: string) => onChange({ ...value, [k]: v });
  return (
    <div className="fields">
      <label className="f full">
        Located close to
        <input type="text" value={value.city} onChange={(e) => set("city")(e.target.value)} placeholder={cityHint} autoComplete="off" maxLength={80} />
      </label>
      <label className="f">
        Age
        <input type="number" inputMode="numeric" min={13} max={100} value={value.age} onChange={(e) => set("age")(e.target.value)} />
      </label>
      <div className="f">
        <label htmlFor={`${id}-m`}>Joined Spotify</label>
        <div className="join">
          <select id={`${id}-m`} aria-label="Month joined" value={value.joinMonth} onChange={(e) => set("joinMonth")(e.target.value)}>
            <option value="">Month</option>
            {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
          </select>
          <select aria-label="Year joined" value={value.joinYear} onChange={(e) => set("joinYear")(e.target.value)}>
            <option value="">Year</option>
            {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
      </div>
      <div className="f full">
        <span>Star sign</span>
        <Chips label="Star sign" options={SIGNS} value={value.sign} onPick={set("sign")} />
      </div>
      <div className="f full">
        <span>Usually listens</span>
        <Chips label="Usually listens" options={LISTENS} value={value.listens} onPick={set("listens")} />
      </div>
    </div>
  );
}
