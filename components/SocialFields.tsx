"use client";

import { cleanHandle, PLATFORMS, SOCIALS, type SocialKey, type Socials } from "@/lib/socials";
import SocialIcon from "./SocialIcon";

export default function SocialFields({ value, onChange }: { value: Socials; onChange: (s: Socials) => void }) {
  return (
    <details className="connect" open={SOCIALS.some((k) => value[k])}>
      <summary>
        <span>
          <b>Connect if you match</b> <span className="opt">(optional)</span>
          <small>Only shown to matches at 80% or more. Paste a username or profile link.</small>
        </span>
      </summary>
      <div className="socials">
        {SOCIALS.map((key: SocialKey) => {
          const p = PLATFORMS[key];
          const raw = value[key] ?? "";
          const bad = raw.trim() !== "" && cleanHandle(key, raw) === null;
          return (
            <label key={key} className={`social${bad ? " bad" : ""}`}>
              <SocialIcon name={key} />
              <span className="sr">{p.label}</span>
              <input
                type="text"
                inputMode={key === "spotify" ? "url" : "text"}
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                maxLength={200}
                placeholder={`${p.label} ${p.placeholder}`}
                value={raw}
                aria-invalid={bad}
                onChange={(e) => onChange({ ...value, [key]: e.target.value })}
              />
            </label>
          );
        })}
      </div>
    </details>
  );
}
