import { z } from "zod";
import { FIRST_YEAR, LAST_YEAR, LISTENS, SIGNS } from "./constants";
import { cleanSocials, PLATFORMS, type Socials } from "./socials";

export const cardSchema = z.object({
  age: z.number().int().min(13).max(100),
  sign: z.enum(SIGNS),
  city: z.string().trim().min(2).max(80),
  listens: z.enum(LISTENS),
  joinMonth: z.number().int().min(1).max(12).nullable().default(null),
  joinYear: z.number().int().min(FIRST_YEAR).max(LAST_YEAR),
});

export const entryInputSchema = z.object({
  name: z.string().trim().min(1).max(40),
  socials: z
    .record(z.string(), z.string().max(200))
    .optional()
    .transform((v, ctx): Socials => {
      const r = cleanSocials(v ?? {});
      if ("error" in r) {
        ctx.addIssue({ code: "custom", message: `that ${PLATFORMS[r.error].label} username doesn't look right` });
        return z.NEVER;
      }
      return r.socials;
    }),
  email: z.union([z.literal(""), z.email().max(120)]).optional(),
  me: cardSchema,
  twin: cardSchema,
});

export type Card = z.infer<typeof cardSchema>;
export type EntryInput = z.infer<typeof entryInputSchema>;
export type StoredCard = Card & { cityKey: string; countryKey: string };

/** "Kuala Lumpur, Malaysia" -> { cityKey: "kuala lumpur", countryKey: "malaysia" } */
export function placeKeys(place: string) {
  const parts = place
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .split(",")
    .map((p) => p.replace(/[^\p{L}\p{N} ]/gu, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean);
  return { cityKey: parts[0] ?? "", countryKey: parts.length > 1 ? parts[parts.length - 1] : "" };
}

export const toStored = (c: Card): StoredCard => ({ ...c, joinMonth: c.joinMonth ?? null, ...placeKeys(c.city) });

/** Strip internal keys before sending a card to the browser. */
export const publicCard = (c: StoredCard): Card => ({
  age: c.age, sign: c.sign, city: c.city, listens: c.listens, joinMonth: c.joinMonth ?? null, joinYear: c.joinYear,
});
