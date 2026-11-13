import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "xosting.net — Fast, reliable hosting";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public", "logo-full.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(ellipse 80% 60% at 30% 0%, rgba(37,99,235,0.55), transparent 60%), radial-gradient(ellipse 60% 50% at 90% 20%, rgba(34,211,238,0.35), transparent 60%), #080B12",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <img src={logoSrc} width={600} height={130} alt="" />
        <div style={{ marginTop: 40, fontSize: 40, color: "rgba(255,255,255,0.75)", display: "flex" }}>
          NVMe SSD · Free SSL · DDoS · 99.99% Uptime · 24/7
        </div>
      </div>
    ),
    size,
  );
}
