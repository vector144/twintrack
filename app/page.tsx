import Link from "next/link";
import Logo from "@/components/Logo";
import Stats from "@/components/Stats";
import TwinForm from "@/components/TwinForm";

export default function Home() {
  return (
    <>
      <header className="hero band">
        <div className="wrap">
          <nav>
            <Logo />
            <Link href="/me">My matches</Link>
            <a href="#how">How it works</a>
          </nav>
          <h1>Your Wrapped card describes a stranger. Let&rsquo;s find them.</h1>
          <p className="lede">
            Your Audio Twin card shows someone who listens just like you. Post what it says, plus your own details.
            When your twin posts theirs, the two cards line up and you find each other.
          </p>
          <p className="fine">Fan-made. Not affiliated with Spotify.</p>
          <Stats />
          <TwinForm />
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
        </div>
      </section>

      <footer className="band">
        <div className="wrap">
          <p><b>Privacy.</b> Nobody can browse a list of cards. Your handle is only shown to people who match you at 80% or more, and your email is never shown. Remove your card at any time from My matches.</p>
          <p>Twintrack is a fan project. Spotify and Wrapped are trademarks of Spotify AB.</p>
        </div>
      </footer>
    </>
  );
}
