import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { UPDATED } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use · Twintrack",
  description: "The simple rules for using Twintrack.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <>
      <SiteHeader title="Terms of use" lede={`The simple rules. Last updated ${UPDATED}.`} />
      <main className="band">
        <div className="wrap prose narrow">
          <h2>The service</h2>
          <p>Twintrack is a free fan project that helps people compare Spotify Wrapped Audio Twin cards. It isn&rsquo;t affiliated with, endorsed by or connected to Spotify. Spotify and Wrapped are trademarks of Spotify AB.</p>

          <h2>Fair use</h2>
          <ul>
            <li>Post your own card and your own details only.</li>
            <li>Don&rsquo;t post anything offensive, misleading or someone else&rsquo;s personal information.</li>
            <li>Don&rsquo;t spam, scrape or try to get around the limits or the privacy rules.</li>
            <li>Be kind when you reach out to a match, and respect it if they don&rsquo;t reply.</li>
          </ul>
          <p>We may remove cards that break these rules.</p>

          <h2>Meeting people</h2>
          <p>A match means some details line up, nothing more. We don&rsquo;t verify who anyone is. Chat on platforms you trust, don&rsquo;t share sensitive information, and meet in public if you ever meet at all.</p>

          <h2>No guarantees</h2>
          <p>The site is provided as it is. We can&rsquo;t promise your twin will post, that every match is your real twin, or that the site is always available.</p>

          <h2>Changes</h2>
          <p>We may update these terms and the <Link href="/privacy">privacy policy</Link>. The date at the top shows the latest version.</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
