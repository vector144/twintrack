import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { UPDATED } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy · Twintrack",
  description: "What Twintrack collects, who can see it, how long it's kept and how to delete it.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <>
      <SiteHeader title="Privacy policy" lede={`Short and plain. Last updated ${UPDATED}.`} />
      <main className="band">
        <div className="wrap prose narrow">
          <h2>What we collect</h2>
          <ul>
            <li><b>Your card:</b> the five details you copy from your Audio Twin card, and the five details you enter about yourself (city, age, star sign, listening time, join date).</li>
            <li><b>How to connect (optional):</b> a display name, and any social usernames you choose to add (Instagram, Snapchat, X, TikTok, Spotify, Discord).</li>
            <li><b>Email (optional):</b> only if you ask to be told about new matches.</li>
            <li><b>A scrambled network ID:</b> a one-way hash of your IP address, used only to limit spam. We don&rsquo;t store your IP address itself.</li>
          </ul>
          <p>We don&rsquo;t use advertising trackers or sell data. We don&rsquo;t ask for your Spotify login and can&rsquo;t see your Spotify account.</p>

          <h2>Who can see it</h2>
          <ul>
            <li>There is no public list or search of cards.</li>
            <li>People whose cards line up with yours see your display name and the details from your &ldquo;About you&rdquo; side, so they can compare.</li>
            <li>Your social usernames are shown only to matches at 80% or more. Others only see whether you shared any.</li>
            <li>Your email is never shown to anyone.</li>
          </ul>

          <h2>Your private key</h2>
          <p>When you post, your browser stores a private key in local storage. It&rsquo;s the only way to edit or delete your card. We keep only a scrambled copy (a hash), so we can&rsquo;t recover it for you. If you clear your browser and lose your private link, the card stays up until you ask us to remove it.</p>

          <h2>How long we keep it</h2>
          <p>Until you remove your card. Removing it deletes it from our database straight away. Spam-limit records expire on their own within an hour.</p>

          <h2>Services we use</h2>
          <ul>
            <li><b>Netlify</b> hosts the site.</li>
            <li><b>MongoDB Atlas</b> stores cards.</li>
            <li><b>Resend</b> sends match emails, only if you give an email.</li>
            <li><b>Google Fonts</b> serves the typefaces.</li>
          </ul>

          <h2>Your choices</h2>
          <p>You can edit or remove your card at any time from <Link href="/me">My matches</Link>. Don&rsquo;t post details you&rsquo;re not comfortable sharing with your matches, and use a handle rather than a phone number.</p>
          <p>Twintrack is meant for people aged 13 and over.</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
