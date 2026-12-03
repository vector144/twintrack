/** Public base URL. Netlify sets URL at build time; APP_URL overrides it. */
export const SITE_URL = (process.env.APP_URL || process.env.URL || "https://findspotifytwin.netlify.app").replace(/\/$/, "");
export const SITE_NAME = "Twintrack";
export const UPDATED = "3 December 2026";
