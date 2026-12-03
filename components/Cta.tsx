import Link from "next/link";

export default function Cta({ text = "Ready? Post your card and find your twin." }: { text?: string }) {
  return (
    <section className="cta">
      <p>{text}</p>
      <Link className="btn" href="/#find">Find my Audio Twin</Link>
    </section>
  );
}
