import { ImageResponse } from "next/og";

export const alt = "Twintrack: find your Spotify Wrapped Audio Twin";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ff5c39", color: "#1b1220", padding: 72, alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div style={{ fontSize: 34, fontWeight: 700, marginBottom: 28 }}>Twintrack</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>Find your Audio Twin.</div>
          <div style={{ fontSize: 32, marginTop: 28, lineHeight: 1.3 }}>Your Wrapped card describes a real listener. Post yours and match both ways.</div>
        </div>
        <div style={{ display: "flex", position: "relative", width: 380, height: 300 }}>
          <div style={{ position: "absolute", left: 0, top: 30, width: 240, height: 240, borderRadius: 999, background: "#1b1220", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 30, height: 30, borderRadius: 999, background: "#ff5c39" }} />
          </div>
          <div style={{ position: "absolute", left: 140, top: 30, width: 240, height: 240, borderRadius: 999, background: "rgba(42,60,255,0.88)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 30, height: 30, borderRadius: 999, background: "#ff5c39" }} />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
