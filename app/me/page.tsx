import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MatchesView from "@/components/MatchesView";

export const metadata: Metadata = { title: "Your matches · Twintrack", robots: { index: false } };

export default function MePage() {
  return (
    <>
      <header className="hero band slim">
        <div className="wrap">
          <SiteNav />
          <h1>Your matches</h1>
          <p className="lede">Each pair of records overlaps as much as the details agree. This page checks for new matches every minute.</p>
        </div>
      </header>
      <main className="band">
        <div className="wrap">
          <MatchesView />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
