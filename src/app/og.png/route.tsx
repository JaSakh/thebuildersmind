import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "#ffffff",
          color: "#1c1b1a",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "2px solid #e5e5e3",
            paddingBottom: 24,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 9999,
                background: "#1c1b1a",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                fontWeight: 800,
                fontFamily: "Georgia, serif",
              }}
            >
              b.
            </div>
            <div
              style={{
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                fontFamily: "Georgia, serif",
              }}
            >
              {site.name}
            </div>
          </div>
          <div
            style={{
              background: "#e04f33",
              color: "#ffffff",
              padding: "10px 20px",
              borderRadius: 10,
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            Live Product Demos
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            background: "#242321",
            color: "#ffffff",
            borderRadius: 24,
            padding: "44px 48px",
          }}
        >
          <div style={{ fontSize: 18, color: "#b9b5ae", letterSpacing: "0.14em", textTransform: "uppercase" }}>
            {`Podcast & Video Show · Hosted by ${site.host}`}
          </div>
          <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.03em" }}>
            Europe&apos;s founders. Live product demos.
          </div>
          <div style={{ fontSize: 24, color: "#d2cec7", lineHeight: 1.35 }}>
            No pitch decks — founders share their screens, demo real products, and share honest lessons on building and scaling.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#666460",
          }}
        >
          <span>YouTube · Spotify · LinkedIn · TikTok</span>
          <span style={{ color: "#1c1b1a", fontWeight: 700 }}>thebuildersmind.show</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
