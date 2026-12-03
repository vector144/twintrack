import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";
import MatchesView from "@/components/MatchesView";

export const metadata: Metadata = { title: "Your matches · Twintrack", robots: { index: false } };

export default function MePage() {
  return (
    <>
      <header className="hero band slim">
        <div className="wrap">
          <nav>
            <Logo />
            <Link href="/">Edit my card</Link>
          </nav>
          <h1>Your matches</h1>
          <p className="lede">Each pair of records overlaps as much as the details agree. This page checks for new matches every minute.</p>
        </div>
      </header>
      <main className="band">
        <div className="wrap">
          <MatchesView />
        </div>
      </main>
      <footer className="band">
        <div className="wrap">
          <p>Twintrack is a fan project. Spotify and Wrapped are trademarks of Spotify AB.</p>
        </div>
      </footer>
    </>
  );
}
