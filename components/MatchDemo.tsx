"use client";

import { useEffect, useRef, useState } from "react";

const ROWS: [string, string][] = [
  ["Located close to", "Kuala Lumpur, Malaysia"],
  ["Age", "55"],
  ["Star sign", "Scorpio"],
  ["Usually listens", "Afternoon"],
  ["Joined Spotify", "Jan 2024"],
];
const THEM: string[] = ["Kuala Lumpur, Malaysia", "56", "Scorpio", "Afternoon", "Jan 2024"];

// Timeline (ms)
const CHAR = 38;
const TYPE_START = 400;
const TOTAL_CHARS = ROWS.reduce((n, [, v]) => n + v.length, 0);
const TYPE_END = TYPE_START + TOTAL_CHARS * CHAR;
const B_IN = TYPE_END + 350;
const CHECK_START = B_IN + 800;
const CHECK_STEP = 320;
const MERGE = CHECK_START + ROWS.length * CHECK_STEP + 250;
const END = MERGE + 3400;

function typed(t: number) {
  let left = Math.max(0, Math.floor((t - TYPE_START) / CHAR));
  return ROWS.map(([, v]) => {
    const n = Math.min(v.length, left);
    left -= n;
    return v.slice(0, n);
  });
}

export default function MatchDemo() {
  const [t, setT] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setT(END - 1);
      return;
    }
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.2 });
    if (box.current) io.observe(box.current);
    let last = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      const dt = Math.min(100, now - last);
      last = now;
      if (visible && !document.hidden) setT((x) => (x + dt >= END ? 0 : x + dt));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const values = typed(t);
  const typing = t >= TYPE_START && t < TYPE_END;
  const activeRow = typing ? values.findIndex((v, i) => v.length < ROWS[i][1].length) : -1;
  const bIn = t >= B_IN;
  const checks = t < CHECK_START ? 0 : Math.min(ROWS.length, Math.floor((t - CHECK_START) / CHECK_STEP) + 1);
  const merged = t >= MERGE;
  const score = merged ? Math.min(96, Math.round(((t - MERGE) / 700) * 96)) : 0;

  return (
    <div ref={box} className={`demo${merged ? " merged" : ""}`} role="img" aria-label="Animated example: an Audio Twin card is filled in, another listener posts, their details match one by one, and the two cards become a two-way match.">
      <div className="dcard da">
        <p className="dhead">Your Audio Twin card</p>
        {ROWS.map(([label], i) => (
          <div className={`drow${i < checks ? " ok" : ""}`} key={label}>
            <span className="dl">{label}</span>
            <span className="dv">
              {values[i] || " "}
              {i === activeRow ? <i className="caret" /> : null}
            </span>
            <span className="dk" aria-hidden="true">✓</span>
          </div>
        ))}
      </div>

      <div className={`dcard db${bIn ? " in" : ""}`}>
        <p className="dhead"><span className="dot" />Aminah just posted</p>
        {ROWS.map(([label], i) => (
          <div className={`drow${i < checks ? " ok" : ""}`} key={label}>
            <span className="dl">{label}</span>
            <span className="dv">{THEM[i]}</span>
            <span className="dk" aria-hidden="true">✓</span>
          </div>
        ))}
      </div>

      <div className="dbadge" aria-hidden={!merged}>
        <svg viewBox="0 0 120 84" width="108" height="76" aria-hidden="true">
          <circle className="v1" cx="44" cy="42" r="30" fill="#1b1220" />
          <circle cx="44" cy="42" r="4" fill="#ff5c39" />
          <circle className="v2" cx="76" cy="42" r="30" fill="#2a3cff" fillOpacity=".88" />
          <circle cx="76" cy="42" r="4" fill="#ff5c39" />
        </svg>
        <b>{score}%</b>
        <span>Two-way match</span>
        <div className="burst" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => <i key={i} style={{ ["--a" as string]: `${i * (360 / 14)}deg`, ["--d" as string]: `${(i % 3) * 60}ms` }} />)}
        </div>
      </div>
    </div>
  );
}
