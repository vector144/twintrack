import Link from "next/link";
import { SiteNav } from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import MatchDemo from "@/components/MatchDemo";
import ReturnBanner from "@/components/ReturnBanner";
import Stats from "@/components/Stats";
import TwinForm from "@/components/TwinForm";

const JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: SITE_NAME,
  url: SITE_URL,
  applicationCategory: "EntertainmentApplication",
  operatingSystem: "Any",
  description: "Find the real person behind your Spotify Wrapped Audio Twin card with two-way matching.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function Home() {
  return (
    <>
      <header className="hero band">
        <div className="wrap">
          <SiteNav />
          <ReturnBanner />
          <div className="heroGrid">
            <h1 className="htitle">Your Wrapped card describes a stranger. Let&rsquo;s find them.</h1>
            <MatchDemo />
            <div className="hcopy">
              <p className="lede">
                Your Audio Twin card shows someone who listens just like you. Post what it says, plus your own details.
                When your twin posts theirs, the two cards line up and you find each other.
              </p>
              <div className="go">
                <a className="btn" href="#find">Find my twin</a>
                <Link className="ghost" href="/how-it-works">How it works</Link>
              </div>
              <Stats />
              <p className="fine">Fan-made. Not affiliated with Spotify.</p>
            </div>
          </div>
          <div id="find">
            <TwinForm />
          </div>
        </div>
      </header>

      <section className="band how" id="how">
        <div className="wrap">
          <h2>How the two cards meet</h2>
          <div className="steps">
            <div>
              <h3>1. Post their card</h3>
              <p>Your Audio Twin card shows their nearby city, age, star sign, listening time and join date. Type it in, it takes a minute.</p>
            </div>
            <div>
              <h3>2. Add your own details</h3>
              <p>Your twin&rsquo;s Wrapped shows the same five facts about you. That&rsquo;s what they&rsquo;ll be searching for.</p>
            </div>
            <div>
              <h3>3. Matched both ways</h3>
              <p>We check your card against them and their card against you. Age can be a year off. When both line up, it&rsquo;s a two-way match.</p>
            </div>
          </div>
          <p className="more"><Link href="/how-it-works">See exactly how matching works</Link> · <Link href="/faq">Read the FAQ</Link></p>
        </div>
      </section>

      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSONLD).replace(/</g, "\\u003c") }} />
    </>
  );
}
