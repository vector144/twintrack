import type { Metadata } from "next";
import Cta from "@/components/Cta";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import Venn from "@/components/Venn";

export const metadata: Metadata = {
  title: "How to find your Spotify Wrapped Audio Twin · Twintrack",
  description: "Step by step: copy your Audio Twin card, add your own details, and see how two-way matching lines your card up with the real person.",
  alternates: { canonical: "/how-it-works" },
};

const RULES: [string, string][] = [
  ["Located close to", "Same city counts fully. A different city in the same country gets half credit, since the card only says \"close to\"."],
  ["Age", "Exact age counts fully. One year off still counts for most of it, because birthdays happen between the card and today."],
  ["Star sign", "Must be the same."],
  ["Usually listens", "Must be the same: early morning, morning, afternoon, early evening, evening or late night."],
  ["Joined Spotify", "Same month and year counts fully. Same year with a different month counts a little; same year with the month left blank counts most of it."],
];

export default function HowItWorks() {
  return (
    <>
      <SiteHeader title="How Twintrack finds your twin" lede="Your Audio Twin card describes them. Their card describes you. When both line up, you've found each other." />
      <main className="band">
        <div className="wrap prose">
          <ol className="flow">
            <li>
              <h2>Open your Audio Twin card</h2>
              <p>In your Wrapped, find the Audio Twin card. It shows five things about your twin: where they're located close to, their age, star sign, when they usually listen, and when they joined Spotify.</p>
            </li>
            <li>
              <h2>Copy it into &ldquo;Their card says&rdquo;</h2>
              <p>Enter exactly what the card shows, even if something looks odd. That&rsquo;s what we search for.</p>
            </li>
            <li>
              <h2>Fill in &ldquo;About you&rdquo;</h2>
              <p>Your twin got a card about you. Add your own five details, the way their card would show them, so they can find you too. Add a display name and, optionally, your socials (Instagram, Snapchat, X, TikTok, Spotify or Discord) so they can reach you.</p>
            </li>
            <li>
              <h2>See your matches</h2>
              <p>Your matches page lists everyone who lines up, with a detail-by-detail comparison. It checks again every minute while it&rsquo;s open, and the home page tells you how many matches you have when you come back.</p>
            </li>
          </ol>

          <h2 className="sec">Matching in both directions</h2>
          <p>Each pair of people gets two scores out of 100. <b>Your card vs them</b> asks how well their details fit your card. <b>Their card vs you</b> asks how well your details fit theirs. Five details count equally:</p>
          <div className="scroll">
            <table className="stack rules">
              <thead><tr><th>Detail</th><th>How it scores</th></tr></thead>
              <tbody>{RULES.map(([k, v]) => <tr key={k}><td className="k" data-l="Detail">{k}</td><td data-l="How it scores">{v}</td></tr>)}</tbody>
            </table>
          </div>

          <div className="kinds">
            <div><Venn score={95} /><h3>Two-way match</h3><p>Both scores are 70 or more. You almost certainly have each other&rsquo;s cards. You can message each other straight away.</p></div>
            <div><Venn score={80} /><h3>One-way match</h3><p>One score is 70 or more. Their card might describe someone else, or a detail was entered differently. Socials unlock from 80.</p></div>
            <div><Venn score={60} /><h3>Close</h3><p>Some details line up. Shown so you can spot a typo, but socials stay hidden.</p></div>
          </div>

          <h2 className="sec">Built to keep you safe</h2>
          <ul className="ticks">
            <li>No public list of cards. You only see people who line up with you.</li>
            <li>Your socials show only at 80% or more. No email or phone number needed.</li>
            <li>No accounts and no passwords. A private key in your browser lets you edit or delete your card.</li>
            <li>Limits on how many cards one network can post stop spam.</li>
          </ul>
          <Cta />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
