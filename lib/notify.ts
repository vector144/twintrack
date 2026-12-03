/** Sends a short "your twin may be here" email through Resend. No-op when not configured. */
export async function sendMatchEmail(to: string, name: string): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return;
  const url = (process.env.APP_URL || "").replace(/\/$/, "");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        subject: "Your Audio Twin may have just shown up",
        text:
          `Hi ${name},\n\nSomeone who lines up with your Audio Twin card just posted on Twintrack.\n\n` +
          `See your matches: ${url}/me\n\n` +
          `You're getting this because you asked to hear about new matches. Remove your card on that page to stop.`,
      }),
    });
    if (!res.ok) console.error("Resend error", res.status, await res.text());
  } catch (e) {
    console.error("Resend failed", e);
  }
}
