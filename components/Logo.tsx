import Link from "next/link";

export default function Logo() {
  return (
    <Link className="logo" href="/">
      <svg width="44" height="30" viewBox="0 0 44 30" aria-hidden="true">
        <circle cx="15" cy="15" r="13" fill="#1b1220" />
        <circle cx="29" cy="15" r="13" fill="#2a3cff" fillOpacity=".9" />
        <circle cx="15" cy="15" r="3" fill="#ff5c39" />
        <circle cx="29" cy="15" r="3" fill="#ff5c39" />
      </svg>
      Twintrack
    </Link>
  );
}
