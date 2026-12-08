import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { seoContent } from "@/data/seo";
import { siteConfig } from "@/data/site";

export const SOCIAL_CARD_SIZE = { width: 1200, height: 630 } as const;
export const SOCIAL_CARD_ALT = `${siteConfig.name}, ${seoContent.jobTitle}`;

const COLORS = {
  background: "#0a0a0c",
  foreground: "#fafafa",
  lavender: "#ede9fe",
  accentSoft: "#c4b5fd",
  accent: "#8b5cf6",
  ring: "rgba(196, 181, 253, 0.28)",
  pill: "rgba(139, 92, 246, 0.16)",
  pillBorder: "rgba(196, 181, 253, 0.4)",
} as const;

const RING_CENTER = { x: 905, y: 500 };
const RING_RADII = [210, 262, 322];
const PILLS = ["PHP", "Java", "Spring Boot", "Docker"];
const PORTRAIT_HEIGHT = 590;
const PORTRAIT_WIDTH = Math.round((PORTRAIT_HEIGHT * 611) / 680);

async function loadPortrait(): Promise<string> {
  const file = await readFile(join(process.cwd(), "src/assets/riwa-portrait-card.png"));
  return `data:image/png;base64,${file.toString("base64")}`;
}

/** Open Graph and Twitter card, drawn at build time from the same data as the page. */
export async function createSocialCard(): Promise<ImageResponse> {
  const portrait = await loadPortrait();
  const { width, height } = SOCIAL_CARD_SIZE;

  return new ImageResponse(
    <div
      style={{
        width,
        height,
        display: "flex",
        position: "relative",
        overflow: "hidden",
        backgroundColor: COLORS.background,
        backgroundImage:
          "radial-gradient(circle at 78% 55%, rgba(91, 46, 145, 0.55), rgba(10, 10, 12, 0) 62%)",
        color: COLORS.foreground,
      }}
    >
      {RING_RADII.map((radius) => (
        <div
          key={radius}
          style={{
            position: "absolute",
            left: RING_CENTER.x - radius,
            top: RING_CENTER.y - radius,
            width: radius * 2,
            height: radius * 2,
            borderRadius: radius,
            border: `2px solid ${COLORS.ring}`,
          }}
        />
      ))}

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={portrait}
        alt=""
        width={PORTRAIT_WIDTH}
        height={PORTRAIT_HEIGHT}
        style={{ position: "absolute", right: 36, bottom: 0 }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: 720,
          height,
          paddingLeft: 80,
        }}
      >
        <div style={{ display: "flex", fontSize: 23, color: COLORS.accentSoft }}>
          {"$ Architecting the Backbone of a Connected {World}"}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 78,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        >
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", marginTop: 18, fontSize: 38, color: COLORS.lavender }}>
          {seoContent.jobTitle}
        </div>
        <div style={{ display: "flex", marginTop: 44 }}>
          {PILLS.map((pill) => (
            <div
              key={pill}
              style={{
                display: "flex",
                marginRight: 14,
                padding: "10px 22px",
                borderRadius: 999,
                fontSize: 24,
                color: COLORS.lavender,
                backgroundColor: COLORS.pill,
                border: `1.5px solid ${COLORS.pillBorder}`,
              }}
            >
              {pill}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width,
          height: 8,
          backgroundImage: `linear-gradient(90deg, ${COLORS.accent}, rgba(91, 46, 145, 0))`,
        }}
      />
    </div>,
    SOCIAL_CARD_SIZE,
  );
}
