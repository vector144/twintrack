import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="band">
      <div className="wrap foot">
        <p><b>Privacy.</b> Nobody can browse a list of cards. Your socials are only shown to people who match you at 80% or more, and your email is never shown. Remove your card at any time from My matches.</p>
        <p className="links">
          <Link href="/">Find my twin</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </p>
        <p>Twintrack is a fan project, not affiliated with or endorsed by Spotify. Spotify and Wrapped are trademarks of Spotify AB.</p>
      </div>
    </footer>
  );
}
