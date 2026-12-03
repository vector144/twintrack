import type { Metadata, Viewport } from "next";
import "./globals.css";

const url = process.env.APP_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: "Twintrack: find your Spotify Wrapped Audio Twin",
  description: "Your Wrapped Audio Twin card describes a real person. Post what your card says, and when your twin posts theirs, the two cards line up.",
  openGraph: {
    title: "Find your Audio Twin",
    description: "Post your Wrapped Audio Twin card and find the real person behind it.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#ff5c39", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Figtree:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
