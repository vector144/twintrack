import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ: finding your Spotify Wrapped Audio Twin · Twintrack",
  description: "Answers about the Wrapped Audio Twin card: who your twin is, how to find them, how matching works, and what happens to your details.",
  alternates: { canonical: "/faq" },
};

const FAQ: { q: string; a: string }[] = [
  {
    q: "What is my Audio Twin on Spotify Wrapped?",
    a: "It's a card in your Wrapped that describes another listener whose taste lines up with yours. It shows where they're located close to, their age, star sign, when they usually listen and when they joined Spotify. It doesn't show their name or profile.",
  },
  {
    q: "Can I find out who my Audio Twin is?",
    a: "Not from Spotify itself. That's what Twintrack is for: you post the five details from your card plus your own five details. If your twin does the same, their details match your card and your details match theirs, so you find each other.",
  },
  {
    q: "How do I find my Audio Twin on Twintrack?",
    a: "Open your Wrapped, go to your Audio Twin card and copy the details into the \"Their card says\" side. Then fill in \"About you\" with your own city, age, star sign, listening time and join date, add a display name and, if you like, your socials. Post it, and your matches page shows anyone who lines up.",
  },
  {
    q: "How does the matching work?",
    a: "Every card is checked in both directions: your card against their details, and their card against yours. Age can be one year off, because birthdays happen. Place matches on the city first, then gives partial credit for the same country. When both directions reach 70% or more, it's a two-way match.",
  },
  {
    q: "Why don't I have a match yet?",
    a: "Your twin hasn't posted yet. Matches appear the moment they do, so share the site with friends and on your story. If you add an email, we'll tell you when a strong match shows up.",
  },
  {
    q: "How do I check back to see if I've matched?",
    a: "Come back to the site in the same browser: the home page greets you with how many matches you have, and My matches lists them. It checks for new matches every minute while open. On another phone or browser, use the private link from your matches page. Add an email and we'll tell you when a strong match posts.",
  },
  {
    q: "How do I connect with my twin?",
    a: "Add any of Instagram, Snapchat, X, TikTok, Spotify or Discord in the optional Connect section. When you match at 80% or more, you each see buttons to message or follow the other, plus a ready-made opening message to copy. All of it is optional.",
  },
  {
    q: "Who can see my details?",
    a: "There's no public list of cards. Your card details are only shown to people your card lines up with, and the socials you add only appear when the match is 80% or more. Your email is never shown to anyone.",
  },
  {
    q: "Do I need an account?",
    a: "No. When you post, your browser keeps a private key to your card. Your matches page gives you a private link to open it on another device. Anyone with that link can edit your card, so keep it to yourself.",
  },
  {
    q: "How do I edit or delete my card?",
    a: "Open My matches on the device you posted from (or your private link). Use Edit my card to change it, or Remove my card to delete it for good.",
  },
  {
    q: "My card shows a different age or city than I expected. What should I enter?",
    a: "Enter exactly what your card shows on the \"Their card says\" side, even if it looks off. On the \"About you\" side, enter what your twin's card would most likely show about you. Matching allows a one-year age gap and partial credit for the same country.",
  },
  {
    q: "Is Twintrack made by Spotify?",
    a: "No. It's an independent fan project and isn't affiliated with or endorsed by Spotify.",
  },
];

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: `${SITE_URL}/faq`,
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <SiteHeader title="Questions about your Audio Twin" lede="Everything about the Wrapped Audio Twin card and how Twintrack finds the person behind it." />
      <main className="band">
        <div className="wrap prose">
          <div className="faq">
            {FAQ.map((f, i) => (
              <details key={f.q} open={i < 3}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <p className="more">Still curious? Read <Link href="/how-it-works">how the matching works</Link> or our <Link href="/privacy">privacy policy</Link>.</p>
          <Cta />
        </div>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
