export const SIGNS = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces",
] as const;

// The listening-time labels Wrapped prints on the Audio Twin card.
export const LISTENS = [
  "Early morning", "Morning", "Afternoon", "Early evening", "Evening", "Late night",
] as const;

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

export const FIRST_YEAR = 2008; // Spotify launched in 2008
export const LAST_YEAR = 2030;

export type Sign = (typeof SIGNS)[number];
export type Listens = (typeof LISTENS)[number];

export const TOKEN_KEY = "tt_token";
export const DRAFT_KEY = "tt_draft";
