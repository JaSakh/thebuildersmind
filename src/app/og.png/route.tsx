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
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0b0b0d 0%, #141418 65%, #2a1010 100%)",
          color: "#f2f2f3",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 9999,
              background: "#ffffff",
              color: "#e5322d",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 900,
            }}
          >
            b.
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-0.02em" }}>
            {site.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Europe&apos;s founders.</span>
            <span style={{ color: "#ff6a3d" }}>Live product demos.</span>
          </div>
          <div style={{ fontSize: 26, color: "#9a9aa3", maxWidth: 940, lineHeight: 1.35 }}>
            Real stories, screen-shared demos, prototypes, pivots, and scaling lessons from European tech founders.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #26262d",
            paddingTop: 24,
            fontSize: 22,
            color: "#9a9aa3",
          }}
        >
          <span>Hosted by {site.host}</span>
          <span style={{ color: "#f2f2f3", fontWeight: 600 }}>thebuildersmind.show</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
