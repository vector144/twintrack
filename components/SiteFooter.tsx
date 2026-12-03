import Link from "next/link";

const MAKER = [
  { label: "GitHub", handle: "vector144", href: "https://github.com/vector144" },
  { label: "X", handle: "@vector_webdev", href: "https://x.com/vector_webdev" },
  { label: "Instagram", handle: "@vector.devv", href: "https://www.instagram.com/vector.devv/" },
];

export default function SiteFooter() {
  return (
    <footer className="band">
      <div className="wrap foot">
        <p><b>Privacy.</b> Nobody can browse a list of cards. Your socials are only shown to people who match you at 80% or more. Remove your card at any time from My matches.</p>
        <p className="links">
          <Link href="/">Find my twin</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </p>
        <div className="maker">
          <span>Made by <b>Satish</b></span>
          {MAKER.map((m) => (
            <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer" aria-label={`${m.label} ${m.handle}`}>
              {m.label} <span>{m.handle}</span>
            </a>
          ))}
        </div>
        <p>Twintrack is a fan project, not affiliated with or endorsed by Spotify. Spotify and Wrapped are trademarks of Spotify AB.</p>
      </div>
    </footer>
  );
}
