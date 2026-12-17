import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Link-preview image (WhatsApp, LinkedIn, X, Slack, Discord...).
// Mirrors the Hero section in the dark theme. Generated at build time.

export const alt =
  "Joseph | Frontend & Full-Stack Developer - Building Digital Experiences with Modern Technology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Dark theme tokens from globals.css
const BG = "#080b16";
const FG = "#f1f5f9";
const PRIMARY = "#22d3ee";
const SECONDARY = "#a78bfa";
const MUTED = "#94a3b8";

// Same layout as SkillConstellation (coordinates in a 0-100 viewBox)
const technologies = [
  { name: "React", x: 25, y: 20, color: "#61DAFB", file: "react.png" },
  { name: "Next.js", x: 75, y: 20, color: "#FFFFFF", file: "next.png" },
  { name: "TypeScript", x: 15, y: 50, color: "#3178C6", file: "typescript.png" },
  { name: "JavaScript", x: 85, y: 50, color: "#F7DF1E", file: "javascript.png" },
  { name: "Node.js", x: 25, y: 80, color: "#339933", file: "node.png" },
  { name: "Tailwind CSS", x: 75, y: 80, color: "#38BDF8", file: "tailwind.png" },
];

const CONSTELLATION = 470; // rendered size in px
const scale = CONSTELLATION / 100;

async function toDataUri(file: string) {
  const data = await readFile(join(process.cwd(), "public/images/skills", file));
  return `data:image/png;base64,${data.toString("base64")}`;
}

export default async function Image() {
  const icons = await Promise.all(technologies.map((t) => toDataUri(t.file)));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 64px 0 80px",
          backgroundColor: BG,
          backgroundImage: `radial-gradient(circle at 15% 20%, rgba(34,211,238,0.16), transparent 40%), radial-gradient(circle at 85% 70%, rgba(167,139,250,0.16), transparent 40%)`,
          color: FG,
          fontFamily: "sans-serif",
        }}
      >
        {/* LEFT: Introduction */}
        <div style={{ display: "flex", flexDirection: "column", width: 600 }}>
          <div
            style={{
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: 6,
              color: PRIMARY,
              marginBottom: 22,
            }}
          >
            HELLO, I&apos;M JOSEPH
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 58,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: -1,
            }}
          >
            <span>Building Digital</span>
            <span>Experiences with</span>
            <span
              style={{
                backgroundImage: `linear-gradient(90deg, ${PRIMARY}, ${SECONDARY})`,
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Modern Technology.
            </span>
          </div>

          <div style={{ marginTop: 28, fontSize: 30, fontWeight: 600 }}>
            Frontend &amp; Full-Stack Developer
          </div>

          <div style={{ marginTop: 14, fontSize: 21, lineHeight: 1.5, color: MUTED }}>
            React · Next.js · TypeScript · Node.js · Express.js · PostgreSQL
          </div>
        </div>

        {/* RIGHT: Skill constellation */}
        <div
          style={{
            position: "relative",
            display: "flex",
            width: CONSTELLATION,
            height: CONSTELLATION,
          }}
        >
          <svg
            width={CONSTELLATION}
            height={CONSTELLATION}
            viewBox="0 0 100 100"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            <circle cx="50" cy="50" r="38" fill="rgba(34,211,238,0.06)" />

            {technologies.map((t) => (
              <line
                key={`l-${t.name}`}
                x1="50"
                y1="50"
                x2={t.x}
                y2={t.y}
                stroke={t.color}
                strokeWidth="1.2"
                strokeOpacity="0.45"
                strokeDasharray="2.5 3"
                strokeLinecap="round"
              />
            ))}

            <circle cx="50" cy="50" r="19" fill="none" stroke="#8B5CF6" strokeWidth="0.55" strokeDasharray="2 2.5" />
            <circle cx="50" cy="50" r="15" fill="rgba(59,130,246,0.12)" stroke="#60A5FA" strokeWidth="0.7" />

            {technologies.map((t) => (
              <circle key={`g-${t.name}`} cx={t.x} cy={t.y} r="11" fill="none" stroke={t.color} strokeWidth="0.6" strokeOpacity="0.45" />
            ))}
            {technologies.map((t) => (
              <circle
                key={`n-${t.name}`}
                cx={t.x}
                cy={t.y}
                r="8.5"
                fill="rgba(30,41,59,0.9)"
                stroke={t.color}
                strokeOpacity="0.65"
                strokeWidth="0.7"
              />
            ))}
          </svg>

          {/* Center label */}
          <div
            style={{
              position: "absolute",
              left: 50 * scale - 50,
              top: 50 * scale - 30,
              width: 100,
              height: 60,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 700,
              color: FG,
            }}
          >
            JS
          </div>

          {/* Icons */}
          {technologies.map((t, i) => (
            // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
            <img
              key={`i-${t.name}`}
              src={icons[i]}
              width={10 * scale}
              height={10 * scale}
              style={{
                position: "absolute",
                left: (t.x - 5) * scale,
                top: (t.y - 5) * scale,
                objectFit: "contain",
              }}
            />
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
