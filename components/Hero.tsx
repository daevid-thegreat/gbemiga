"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        background: "#0D1117",
        display: "flex",
        alignItems: "center",
        paddingTop: 100,
        paddingBottom: 64,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Blue glow */}
      <div
        style={{
          position: "absolute",
          top: -100,
          right: "10%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(26,86,219,0.18) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      {/* Yellow glow */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "5%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(251,191,36,0.1) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      <div className="container hero-inner" style={{ position: "relative", zIndex: 1 }}>
        <div className="hero-grid">
          {/* Left */}
          <div>
            {/* Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 14px 6px 6px",
                borderRadius: 999,
                background: "rgba(251,191,36,0.1)",
                border: "1px solid rgba(251,191,36,0.25)",
                marginBottom: 28,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#FBBF24",
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#FBBF24",
                  fontFamily: "Syne, sans-serif",
                  letterSpacing: "0.06em",
                }}
              >
                Available for projects
              </span>
            </div>

            <h1 className="hero-heading">
              I&apos;m{" "}
              <span
                style={{
                  color: "#FBBF24",
                  display: "inline-block",
                  position: "relative",
                }}
              >
                Gbemiga Samson
                <svg
                  viewBox="0 0 200 12"
                  style={{
                    position: "absolute",
                    bottom: -6,
                    left: 0,
                    width: "100%",
                    height: 8,
                  }}
                >
                  <path
                    d="M2 8 C50 2, 150 2, 198 8"
                    stroke="#1A56DB"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <br />
              <span style={{ color: "#E5E7EB" }}>Brand Designer</span>
            </h1>

            <p className="hero-paragraph">
              I craft brand identities, strategies, and communications that
              help businesses tell clearer, stronger, and more confident stories.
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 48 }}>
              <button
                style={{
                  padding: "14px 28px",
                  borderRadius: 999,
                  background: "#1A56DB",
                  color: "#fff",
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: "pointer",
                  border: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                View Portfolio ↗
              </button>
              <button
                style={{
                  padding: "14px 28px",
                  borderRadius: 999,
                  background: "transparent",
                  color: "#FBBF24",
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: "pointer",
                  border: "1.5px solid rgba(251,191,36,0.4)",
                }}
              >
                Download CV
              </button>
            </div>

            {/* Stats row */}
            <div className="hero-stats">
              {[
                { num: "50+", label: "Projects" },
                { num: "3+", label: "Years Exp" },
                { num: "10+", label: "Brands Built" },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className="hero-stat"
                  style={{
                    borderRight: i < 2 ? "1px solid rgba(255,255,255,0.08)" : "none",
                    paddingLeft: i > 0 ? 24 : 0,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "Syne, sans-serif",
                      fontWeight: 800,
                      fontSize: "1.6rem",
                      color: "#FBBF24",
                    }}
                  >
                    {stat.num}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "rgba(255,255,255,0.4)",
                      fontFamily: "DM Sans, sans-serif",
                      marginTop: 2,
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — photo */}
          <div className="hero-photo-wrap" style={{ position: "relative" }}>
            {/* Decorative ring */}
            <div
              style={{
                position: "absolute",
                inset: -16,
                borderRadius: 32,
                border: "1px solid rgba(26,86,219,0.3)",
                zIndex: 0,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: -32,
                borderRadius: 40,
                border: "1px solid rgba(251,191,36,0.15)",
                zIndex: 0,
              }}
            />

            <div
              style={{
                position: "relative",
                borderRadius: 24,
                overflow: "hidden",
                background: "#161B22",
                zIndex: 1,
                aspectRatio: "3/4",
              }}
            >
              <Image
                src="/images/gbenga.png"
                alt="Gbemiga Samson"
                width={420}
                height={560}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
                priority
              />
              {/* Gradient overlay at bottom */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 120,
                  background: "linear-gradient(to top, #0D1117 0%, transparent 100%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 420px;
          gap: 64px;
          align-items: center;
        }

        .hero-heading {
          font-family: Syne, sans-serif;
          font-weight: 800;
          font-size: clamp(2.6rem, 5vw, 4rem);
          line-height: 1.08;
          color: #ffffff;
          margin-bottom: 20px;
        }

        .hero-paragraph {
          font-size: 16px;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.5);
          font-family: "DM Sans", sans-serif;
          max-width: 440px;
          margin-bottom: 36px;
        }

        .hero-stats {
          display: flex;
          gap: 0;
          padding-top: 28px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }

        .hero-stat {
          flex: 1;
          padding-right: 24px;
        }

        .hero-photo-wrap {
          width: 100%;
          max-width: 420px;
          margin: 0 auto;
        }

        /* Tablet: tighten the gap and shrink the photo column before stacking */
        @media (max-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr 320px;
            gap: 40px;
          }
        }

        /* Mobile: stack into a single column, text first, photo below */
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .hero-grid > div:first-child {
            order: 1;
          }

          .hero-photo-wrap {
            order: 2;
            max-width: 320px;
          }

          .hero-paragraph {
            max-width: 100%;
          }

          .hero-stats {
            justify-content: space-between;
          }

          .hero-stat {
            padding-right: 12px !important;
            padding-left: 12px !important;
          }
        }

        @media (max-width: 420px) {
          .hero-photo-wrap {
            max-width: 100%;
          }
        }
      `}</style>
    </section>
  );
}