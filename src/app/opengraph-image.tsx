import { ImageResponse } from "next/og";
import { SITE_INFO } from "@/features/data/site";
import { user } from "@/features/data/user";

export const alt = SITE_INFO.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview card shown when the site is shared on LinkedIn, X, WhatsApp, etc. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "#0a0a0a",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#a1a1aa" }}>
          {SITE_INFO.url.replace(/^https?:\/\//, "")}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -2 }}>
            {user.userName}
          </div>
          <div style={{ fontSize: 44, color: "#4ade80", marginTop: 12 }}>
            {SITE_INFO.role}
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#a1a1aa",
              marginTop: 28,
              maxWidth: 900,
            }}
          >
            {`React · Next.js · TypeScript · Node.js — ${user.address}`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
