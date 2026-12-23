import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "PostStudio: templates for Instagram posts, stories and carousels";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function dataUrl(path: string, type: string) {
  const file = await readFile(join(process.cwd(), "public", path));
  return `data:${type};base64,${file.toString("base64")}`;
}

export default async function OpenGraphImage() {
  const [icon, a, b] = await Promise.all([
    dataUrl("images/app-icon.png", "image/png"),
    dataUrl("images/designs/balloons-jan.jpg", "image/jpeg"),
    dataUrl("images/designs/xmas.jpg", "image/jpeg"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#F7F2E8",
          padding: "60px 64px",
          gap: 30,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 70,
            backgroundColor: "#8FA332",
          }}
        />
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            paddingBottom: 40,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <img src={icon} width={72} height={72} alt="" style={{ borderRadius: 18 }} />
            <div style={{ color: "#191814", fontSize: 44, fontWeight: 700 }}>PostStudio</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                color: "#191814",
                fontSize: 74,
                fontWeight: 800,
                lineHeight: 1.0,
                letterSpacing: -2,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span>Your camera roll,</span>
              <span style={{ color: "#535F22" }}>post-ready.</span>
            </div>
            <div style={{ marginTop: 22, color: "#514D44", fontSize: 28, lineHeight: 1.35 }}>
              Templates for Instagram posts, stories and carousels.
            </div>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            {[
              ["Every size", "#CBE6FA"],
              ["Carousels", "#F6EC8E"],
              ["Month recaps", "#F4B8DC"],
              ["No account", "#FFFFFF"],
            ].map(([tag, bg]) => (
              <div
                key={tag}
                style={{
                  backgroundColor: bg,
                  color: "#191814",
                  fontSize: 20,
                  fontWeight: 700,
                  padding: "10px 18px",
                  borderRadius: 999,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        <div style={{ width: 420, display: "flex", position: "relative" }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 40,
              display: "flex",
              backgroundColor: "#FFFFFF",
              padding: 10,
              transform: "rotate(-8deg)",
              boxShadow: "0 18px 40px rgba(25,24,20,0.25)",
            }}
          >
            <img src={b} width={220} height={275} alt="" />
          </div>
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 110,
              display: "flex",
              backgroundColor: "#FFFFFF",
              padding: "10px 10px 40px",
              transform: "rotate(6deg)",
              boxShadow: "0 18px 40px rgba(25,24,20,0.28)",
            }}
          >
            <img src={a} width={240} height={300} alt="" />
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
