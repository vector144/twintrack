import type { SocialKey } from "@/lib/socials";

/** Simple, generic glyphs (not brand logos) so each field is easy to tell apart. */
const COLORS: Record<SocialKey, string> = {
  instagram: "#d62976",
  snapchat: "#f7d400",
  x: "#1b1220",
  tiktok: "#00b8b0",
  spotify: "#1aa34a",
  discord: "#5865f2",
};
const LETTER: Record<SocialKey, string> = { instagram: "IG", snapchat: "SC", x: "X", tiktok: "TT", spotify: "SP", discord: "DC" };

export default function SocialIcon({ name }: { name: SocialKey }) {
  return (
    <span className="sicon" style={{ background: COLORS[name], color: name === "snapchat" ? "#1b1220" : "#fff" }} aria-hidden="true">
      {LETTER[name]}
    </span>
  );
}
