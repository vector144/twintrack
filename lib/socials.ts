/** Social platforms people can share with strong matches. Shared by server and browser. */
export const SOCIALS = ["instagram", "snapchat", "x", "tiktok", "spotify", "discord"] as const;
export type SocialKey = (typeof SOCIALS)[number];
export type Socials = Partial<Record<SocialKey, string>>;

type Platform = {
  label: string;
  placeholder: string;
  /** Hosts whose profile URLs we accept and strip. */
  hosts: string[];
  pattern: RegExp;
  /** Profile URL (or null when the platform has none, like Discord). */
  url: (u: string) => string | null;
  /** Wording on the button a match taps. */
  action: string;
};

export const PLATFORMS: Record<SocialKey, Platform> = {
  instagram: {
    label: "Instagram", placeholder: "username", hosts: ["instagram.com", "www.instagram.com", "ig.me"],
    pattern: /^[a-z0-9._]{1,30}$/i, url: (u) => `https://ig.me/m/${u}`, action: "Message on Instagram",
  },
  snapchat: {
    label: "Snapchat", placeholder: "username", hosts: ["snapchat.com", "www.snapchat.com"],
    pattern: /^[a-z][a-z0-9._-]{2,14}$/i, url: (u) => `https://www.snapchat.com/add/${u}`, action: "Add on Snapchat",
  },
  x: {
    label: "X", placeholder: "username", hosts: ["x.com", "www.x.com", "twitter.com", "www.twitter.com"],
    pattern: /^[a-z0-9_]{1,15}$/i, url: (u) => `https://x.com/${u}`, action: "Open on X",
  },
  tiktok: {
    label: "TikTok", placeholder: "username", hosts: ["tiktok.com", "www.tiktok.com"],
    pattern: /^[a-z0-9._]{2,24}$/i, url: (u) => `https://www.tiktok.com/@${u}`, action: "Open on TikTok",
  },
  spotify: {
    label: "Spotify", placeholder: "profile link or user ID", hosts: ["open.spotify.com", "spotify.com"],
    pattern: /^[a-z0-9._-]{1,64}$/i, url: (u) => `https://open.spotify.com/user/${encodeURIComponent(u)}`, action: "Follow on Spotify",
  },
  discord: {
    label: "Discord", placeholder: "username", hosts: [],
    pattern: /^[a-z0-9._]{2,32}$/, url: () => null, action: "Copy Discord username",
  },
};

/**
 * Turn whatever someone pastes ("@name", "instagram.com/name/", a Spotify share link)
 * into a bare username. Returns "" for empty input and null when it isn't valid.
 */
export function cleanHandle(key: SocialKey, raw: string): string | null {
  let v = raw.trim();
  if (!v) return "";
  const p = PLATFORMS[key];
  const m = v.match(/^(?:https?:\/\/)?([^/?#]+)(\/[^?#]*)?/i);
  if (m && p.hosts.includes(m[1].toLowerCase())) {
    const parts = (m[2] ?? "").split("/").filter(Boolean);
    if (key === "spotify") v = parts[0] === "user" ? parts[1] ?? "" : "";
    else if (key === "snapchat") v = parts[0] === "add" ? parts[1] ?? "" : parts[0] ?? "";
    else if (key === "instagram" && m[1].toLowerCase() === "ig.me") v = parts[0] === "m" ? parts[1] ?? "" : "";
    else v = parts[0] ?? "";
    try { v = decodeURIComponent(v); } catch { /* keep as is */ }
  }
  v = v.replace(/^@/, "");
  if (key === "discord") v = v.toLowerCase();
  return p.pattern.test(v) ? v : null;
}

/** Validate and clean every field; returns the cleaned set or the first bad platform. */
export function cleanSocials(input: unknown): { socials: Socials } | { error: SocialKey } {
  const o = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const socials: Socials = {};
  for (const key of SOCIALS) {
    const raw = typeof o[key] === "string" ? (o[key] as string).slice(0, 200) : "";
    const v = cleanHandle(key, raw);
    if (v === null) return { error: key };
    if (v) socials[key] = v;
  }
  return { socials };
}

export const hasSocials = (s: Socials | undefined) => !!s && SOCIALS.some((k) => !!s[k]);
