"use client";
import { useState } from "react";

const cats = ["All", "Brand Identity", "Social Media", "Logofolio", "Print"];

const projects = [
  { title: "SM Creatives", client: "Only1akb", date: "10 Nov 2025", cat: "Social Media", emoji: "🎭", hue: "#0f1a3a" },
  { title: "Brand Merch", client: "Steezaverse", date: "15 Dec 2025", cat: "Brand Identity", emoji: "👕", hue: "#0f2010" },
  { title: "World Day", client: "Payaza", date: "13 Aug 2023", cat: "Social Media", emoji: "🌍", hue: "#1a1a0f" },
  { title: "Nova Wheels", client: "Nova Wheels", date: "20 Mar 2024", cat: "Brand Identity", emoji: "🚗", hue: "#0a1628" },
  { title: "Yakoyo Logo", client: "Yakoyo Afrikana", date: "05 Jul 2024", cat: "Logofolio", emoji: "🌺", hue: "#1a0f00" },
  { title: "Skye's Corner", client: "Skye's Corner", date: "18 Sep 2024", cat: "Brand Identity", emoji: "☁️", hue: "#001a2a" },
];

export default function Portfolio() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.cat === active);

  return (
    <section id="project" className="section" style={{ background: "#fff" }}>
      <div className="container">

        {/* Header */}
        <div className="portfolio-header">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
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
                My Work
              </span>
            </div>
            <h2
              style={{
                fontFamily: "Syne, sans-serif",
                fontWeight: 800,
                fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
                color: "#0D1117",
                lineHeight: 1.15,
              }}
            >
              Let&apos;s have a look at my{" "}
              <span style={{ color: "#1A56DB" }}>Portfolio</span>
            </h2>
          </div>
        </div>

        {/* Filter pills */}
        <div className="portfolio-filters">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              style={{
                padding: "8px 18px",
                borderRadius: 999,
                fontFamily: "Syne, sans-serif",
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer",
                transition: "all 0.2s",
                background: active === c ? "#1A56DB" : "#F8F9FC",
                color: active === c ? "#fff" : "#6B7280",
                border: active === c ? "none" : "1px solid #E5E7EB",
                whiteSpace: "nowrap",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="portfolio-grid">
          {filtered.map((p) => (
            <div
              key={p.title}
              style={{
                borderRadius: 16,
                overflow: "hidden",
                border: "1px solid #E5E7EB",
                cursor: "pointer",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
            >
              {/* Preview area */}
              <div
                style={{
                  height: 180,
                  background: p.hue,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* dot grid */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />
                <span style={{ fontSize: 48, position: "relative", zIndex: 1 }}>{p.emoji}</span>

                {/* Arrow */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 12,
                    right: 12,
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: "#1A56DB",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontSize: 14,
                    zIndex: 2,
                  }}
                >
                  ↗
                </div>
              </div>

              {/* Meta */}
              <div
                style={{
                  padding: "14px 16px",
                  background: "#fff",
                }}
              >
                <div
                  style={{
                    fontFamily: "Syne, sans-serif",
                    fontWeight: 700,
                    fontSize: 14,
                    color: "#0D1117",
                    marginBottom: 6,
                  }}
                >
                  {p.title}
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 16,
                    fontSize: 12,
                    color: "#9CA3AF",
                    fontFamily: "DM Sans, sans-serif",
                    flexWrap: "wrap",
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "#FBBF24",
                        display: "inline-block",
                      }}
                    />
                    {p.client}
                  </span>
                  <span>{p.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Collab note */}
        <div className="portfolio-collab">
          <div>
            <div
              style={{
                fontFamily: "Syne, sans-serif",
                fontWeight: 700,
                fontSize: 17,
                color: "#0D1117",
                marginBottom: 6,
              }}
            >
              Various brand collaborations
            </div>
            <p
              style={{
                fontSize: 13,
                lineHeight: 1.7,
                color: "#4B5563",
                fontFamily: "DM Sans, sans-serif",
                maxWidth: 600,
              }}
            >
              I&apos;ve had the privilege of collaborating with Payaza, Steezeverse, Skye&apos;s Corner,
              Starline Pro, Nova Wheels, Yakoyo Afrikana, and numerous startups — creating
              identities and communications that make a real impact.
            </p>
          </div>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: "#1A56DB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 18,
              flexShrink: 0,
            }}
          >
            ↗
          </div>
        </div>
      </div>

      <style jsx>{`
        .portfolio-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 40px;
          flex-wrap: wrap;
          gap: 20px;
        }

        .portfolio-filters {
          display: flex;
          gap: 8px;
          flex-wrap: nowrap;
          overflow-x: auto;
          margin-bottom: 36px;
          padding-bottom: 4px;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
        }

        .portfolio-filters::-webkit-scrollbar {
          display: none;
        }

        .portfolio-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .portfolio-collab {
          margin-top: 56px;
          padding: 28px 32px;
          border-radius: 20px;
          background: #eef3ff;
          border: 1px solid rgba(26, 86, 219, 0.15);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }

        /* Tablet: 2 columns */
        @media (max-width: 900px) {
          .portfolio-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        /* Mobile: 1 column, tighter collab card padding */
        @media (max-width: 600px) {
          .portfolio-grid {
            grid-template-columns: 1fr;
          }

          .portfolio-collab {
            padding: 24px 20px;
          }
        }
      `}</style>
    </section>
  );
}