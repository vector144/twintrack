import Link from "next/link";
import Logo from "./Logo";

export function SiteNav() {
  return (
    <nav>
      <Logo />
      <Link href="/how-it-works">How it works</Link>
      <Link href="/faq">FAQ</Link>
      <Link href="/me">My matches</Link>
    </nav>
  );
}

/** Coral header band for inner pages. */
export default function SiteHeader({ title, lede }: { title: string; lede?: string }) {
  return (
    <header className="hero band slim">
      <div className="wrap">
        <SiteNav />
        <h1>{title}</h1>
        {lede ? <p className="lede">{lede}</p> : null}
      </div>
    </header>
  );
}
