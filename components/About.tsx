"use client";

const skills = [
  { name: "Photoshop", level: 92 },
  { name: "Illustrator", level: 88 },
  { name: "CorelDraw", level: 85 },
  { name: "Figma", level: 90 },
  { name: "Canva", level: 95 },
  { name: "AI Tools", level: 80 },
];

export default function About() {
  return (
    <section id="about" className="section" style={{ background: "#F8F9FC" }}>
      <div className="container">

        {/* Section label */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 56 }}>
          <div style={{ width: 32, height: 2, background: "#1A56DB" }} />
          <span
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: 12,
              letterSpacing: "0.12em",
              color: "#1A56DB",
              textTransform: "uppercase",
            }}
          >
            About Me
          </span>
        </div>

        <div className="about-grid">
          {/* Left */}
          <div>
            <h2 className="about-heading">
              Designing brands that{" "}
              <span style={{ color: "#1A56DB" }}>speak</span>{" "}
              before you say a{" "}
              <span
                style={{
                  color: "#FBBF24",
                  fontStyle: "italic",
                }}
              >
                word
              </span>
            </h2>

            <p
              style={{
                fontSize: 15,
                lineHeight: 1.75,
                color: "#4B5563",
                fontFamily: "DM Sans, sans-serif",
                marginBottom: 16,
              }}
            >
              I&apos;m Gbemiga Samson — a brand designer and strategist who bridges the gap
              between how a brand thinks and how it shows up in the world. I build visual
              systems that don&apos;t just look good, but mean something.
            </p>
            <p
              style={{
                fontSize: 15,
                lineHeight: 1.75,
                color: "#4B5563",
                fontFamily: "DM Sans, sans-serif",
                marginBottom: 36,
              }}
            >
              From logofolios to full brand systems, social media communication to print —
              every pixel serves the story. Every color earns its place.
            </p>

            {/* Highlights */}
            <div className="about-highlights">
              {[
                { icon: "🎨", text: "Brand Identity Design" },
                { icon: "♟️", text: "Brand Strategy" },
                { icon: "📣", text: "Social Media Comms" },
                { icon: "🖨️", text: "Print & Merch" },
              ].map((item) => (
                <div
                  key={item.text}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "12px 16px",
                    borderRadius: 12,
                    background: "#fff",
                    border: "1px solid #E5E7EB",
                  }}
                >
                  <span style={{ fontSize: 18 }}>{item.icon}</span>
                  <span
                    style={{
                      fontFamily: "Syne, sans-serif",
                      fontWeight: 600,
                      fontSize: 13,
                      color: "#0D1117",
                    }}
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — skill bars */}
          <div>
            <div
              style={{
                padding: 32,
                borderRadius: 20,
                background: "#fff",
                border: "1px solid #E5E7EB",
                boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
              }}
            >
              <h3
                style={{
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 700,
                  fontSize: 16,
                  color: "#0D1117",
                  marginBottom: 28,
                }}
              >
                Design Toolset
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: 8,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "DM Sans, sans-serif",
                          fontWeight: 600,
                          fontSize: 14,
                          color: "#374151",
                        }}
                      >
                        {skill.name}
                      </span>
                      <span
                        style={{
                          fontFamily: "Syne, sans-serif",
                          fontWeight: 700,
                          fontSize: 13,
                          color: "#1A56DB",
                        }}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div
                      style={{
                        height: 6,
                        borderRadius: 999,
                        background: "#EEF3FF",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${skill.level}%`,
                          height: "100%",
                          borderRadius: 999,
                          background: "linear-gradient(90deg, #1A56DB, #FBBF24)",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: start;
        }

        .about-heading {
          font-family: Syne, sans-serif;
          font-weight: 800;
          font-size: clamp(2rem, 3.5vw, 3rem);
          line-height: 1.15;
          color: #0d1117;
          margin-bottom: 20px;
        }

        .about-highlights {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        /* Tablet: tighten the gap before stacking */
        @media (max-width: 1024px) {
          .about-grid {
            gap: 48px;
          }
        }

        /* Mobile: stack into a single column */
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        /* Small phones: drop highlights to a single column too */
        @media (max-width: 420px) {
          .about-highlights {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}