import { ImageResponse } from "next/og"
import { event } from "@/data/site-content"

export const alt = `${event.name} — exporting India to the world, ${event.city}, ${event.dateLabel}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", overflow: "hidden", position: "relative", flexDirection: "column", justifyContent: "space-between", padding: "58px 66px", background: "radial-gradient(ellipse at 82% 46%, rgba(36, 103, 166, .31), transparent 43%), linear-gradient(135deg, #070b12 40%, #0d1826)", color: "#f3f6fb", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 13, fontSize: 19, fontWeight: 700, letterSpacing: 2 }}>
        <div style={{ display: "flex", width: 25, height: 25, border: "2px solid #8ae8f8", transform: "rotate(-14deg)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <span>DOEXIM</span>
          <span style={{ color: "#168bff" }}>NETWORK</span>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", minHeight: 390 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 17, width: 620 }}>
          <div style={{ display: "flex", color: "#a7b2c0", fontSize: 13, letterSpacing: 4 }}>A GLOBAL B2B TRADE ECOSYSTEM</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 64, lineHeight: 1, fontWeight: 700, letterSpacing: -4 }}>
            <span>EXPORTING INDIA</span>
            <span style={{ color: "#76ddf4" }}>TO THE WORLD.</span>
          </div>
          <div style={{ display: "flex", color: "#b9c5d4", fontSize: 18, letterSpacing: 1 }}>{event.dateLabel.toUpperCase()} · {event.city.toUpperCase()}, {event.countryName.toUpperCase()}</div>
        </div>
        <div style={{ display: "flex", position: "absolute", right: 62, top: 91, width: 390, height: 390, borderRadius: "50%", background: "radial-gradient(circle at 34% 31%, #63a6cb, #214c70 34%, #10243a 65%, #091321 73%)", border: "1px solid rgba(138,232,248,.55)", boxShadow: "0 0 55px rgba(77,170,226,.3), inset -26px -20px 50px rgba(1,7,17,.65)" }}>
          <div style={{ display: "flex", position: "absolute", inset: 5, border: "1px solid rgba(138,232,248,.35)", borderRadius: "50%", transform: "rotate(-24deg) scaleY(.38)" }} />
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid rgba(210,228,255,.2)", paddingTop: 17, color: "#8795a8", fontSize: 12, letterSpacing: 3 }}>
        <span>EXPORT · NETWORK · OPPORTUNITY</span>
        <span>INDIA, CONNECTED TO THE WORLD</span>
      </div>
    </div>,
    { ...size },
  )
}
