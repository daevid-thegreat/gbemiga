"use client";
import { useState } from "react";

const testimonials = [
  {
    name: "Rabiu Abdulshakur",
    title: "CEO, Steezaverse Limited",
    rating: 5,
    text: "Gbemiga completely transformed Steezeverse's brand identity. His designs gave our label a distinct voice and a cohesive visual language that truly resonates with our audience. Every asset feels intentional, bold, and on-brand — he doesn't just design, he elevates a brand.",
    initials: "RA",
    color: "#1A56DB",
  },
  {
    name: "Dante",
    title: "CEO, Starline Pro",
    rating: 5,
    text: "Gbemiga's brand design approach gave Starline Pro a clear, distinctive voice. Every visual is helping us communicate more effectively with our audience. Working with him was seamless from start to finish.",
    initials: "D",
    color: "#FBBF24",
  },
  {
    name: "Payaza Team",
    title: "Marketing, Payaza Africa",
    rating: 5,
    text: "Gbemiga redefined our brand identity and gave us a lasting impression in a crowded fintech market. His work is intentional and memorable — exactly what our brand needed.",
    initials: "PT",
    color: "#1A56DB",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  return (
    <section className="testimonials-section">
      {/* Glows */}
      <div
        style={{
          position: "absolute",
          top: -60,
          left: "20%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(26,86,219,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -60,
          right: "10%",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(251,191,36,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "5px 14px",
              borderRadius: 999,
              background: "rgba(251,191,36,0.1)",
              border: "1px solid rgba(251,191,36,0.2)",
              marginBottom: 20,
            }}
          >
            <span style={{ color: "#FBBF24", fontSize: 11 }}>★★★★★</span>
            <span
              style={{
                fontSize: 11,
                fontFamily: "Syne, sans-serif",
                fontWeight: 600,
                color: "#FBBF24",
              }}
            >
              4.9 / 5 Average
            </span>
          </div>

          <h2
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
              color: "#fff",
              lineHeight: 1.2,
              marginBottom: 14,
            }}
          >
            Testimonials That{" "}
            <span style={{ color: "#FBBF24" }}>Speak</span> to My Results
          </h2>
          <p
            style={{
              fontSize: 14,
              color: "rgba(255,255,255,0.4)",
              fontFamily: "DM Sans, sans-serif",
              maxWidth: 480,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Leaders I&apos;ve worked with on how my work transformed their brands.
          </p>
        </div>

        {/* Cards */}
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              onClick={() => setCurrent(i)}
              style={{
                padding: 24,
                borderRadius: 16,
                background: "rgba(255,255,255,0.04)",
                border: `1px solid ${i === current ? "rgba(26,86,219,0.5)" : "rgba(255,255,255,0.06)"}`,
                cursor: "pointer",
                transition: "all 0.2s",
                opacity: i === current ? 1 : 0.6,
                transform: i === current ? "scale(1.02)" : "scale(1)",
                position: "relative",
              }}
            >
              {/* Giant quote */}
              <div
                style={{
                  position: "absolute",
                  top: 12,
                  right: 16,
                  fontFamily: "Georgia, serif",
                  fontSize: 72,
                  lineHeight: 1,
                  color: "rgba(255,255,255,0.04)",
                  pointerEvents: "none",
                  userSelect: "none",
                }}
              >
                &quot;
              </div>

              {/* Stars */}
              <div style={{ display: "flex", gap: 2, marginBottom: 14 }}>
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j} style={{ color: "#FBBF24", fontSize: 14 }}>★</span>
                ))}
              </div>

              <p
                style={{
                  fontSize: 13,
                  lineHeight: 1.7,
                  color: "rgba(255,255,255,0.65)",
                  fontFamily: "DM Sans, sans-serif",
                  marginBottom: 20,
                  fontStyle: "italic",
                }}
              >
                &ldquo;{t.text}&rdquo;
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: t.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Syne, sans-serif",
                    fontWeight: 700,
                    fontSize: 12,
                    color: t.color === "#FBBF24" ? "#0D1117" : "#fff",
                    flexShrink: 0,
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "Syne, sans-serif",
                      fontWeight: 700,
                      fontSize: 13,
                      color: "#fff",
                    }}
                  >
                    {t.name}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "rgba(255,255,255,0.4)",
                      fontFamily: "DM Sans, sans-serif",
                    }}
                  >
                    {t.title}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 6,
            marginTop: 32,
          }}
        >
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                height: 6,
                width: i === current ? 24 : 6,
                borderRadius: 999,
                background: i === current ? "#1A56DB" : "rgba(255,255,255,0.2)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        .testimonials-section {
          background: #0d1117;
          border-radius: 28px;
          margin: 0 16px 0;
          padding: 80px 0;
          overflow: hidden;
          position: relative;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        /* Tablet: 2 columns, third card spans full width */
        @media (max-width: 900px) {
          .testimonials-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        /* Mobile: 1 column, tighter outer spacing */
        @media (max-width: 600px) {
          .testimonials-section {
            margin: 0 8px 0;
            padding: 56px 0;
            border-radius: 20px;
          }

          .testimonials-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}