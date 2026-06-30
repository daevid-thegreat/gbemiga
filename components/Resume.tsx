"use client";

const experiences = [
  {
    company: "Payaza Africa Limited",
    period: "Sep 2023 – Present",
    role: "Brand Designer",
    desc: "Designed brand and marketing visuals supporting Payaza's identity, campaigns, and digital communication in a fast-paced fintech environment.",
    tag: "Fintech",
  },
  {
    company: "Steezaverse Limited",
    period: "Oct 2024 – Present",
    role: "Brand Strategist / Designer",
    desc: "Built Steezeverse's visual identity and communication system, defining a bold and memorable fashion brand from the ground up.",
    tag: "Fashion",
  },
  {
    company: "Starline Pro Media",
    period: "Sep 2025 – Present",
    role: "Brand Strategist / Designer",
    desc: "Leading brand strategy and design for a media company, crafting visual systems that communicate authority and creativity.",
    tag: "Media",
  },
];

export default function Resume() {
  return (
    <section id="resume" className="section" style={{ background: "#F8F9FC" }}>
      <div className="container">

        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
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
            Experience
          </span>
        </div>

        <h2
          style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
            color: "#0D1117",
            marginBottom: 56,
            lineHeight: 1.15,
          }}
        >
          My{" "}
          <span style={{ color: "#1A56DB" }}>Work</span>{" "}
          Experience
        </h2>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div className="timeline-line" />

          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            {experiences.map((exp, i) => (
              <div key={exp.company} className="timeline-row">
                {/* Left — company/tag/period (desktop only) */}
                <div className="timeline-left">
                  <h3 className="timeline-company">{exp.company}</h3>
                  <span
                    className="timeline-tag"
                    style={{
                      background: i % 2 === 0 ? "#EEF3FF" : "#FFFBEB",
                      color: i % 2 === 0 ? "#1A56DB" : "#D97706",
                    }}
                  >
                    {exp.tag}
                  </span>
                  <p className="timeline-period">{exp.period}</p>
                </div>

                {/* Dot */}
                <div className="timeline-dot-wrap">
                  <div
                    className="timeline-dot"
                    style={{
                      background: i === 1 ? "#FBBF24" : "#1A56DB",
                      boxShadow: `0 0 0 3px ${i === 1 ? "rgba(251,191,36,0.3)" : "rgba(26,86,219,0.3)"}`,
                    }}
                  />
                </div>

                {/* Right — role/desc (always), company/tag/period repeated for mobile */}
                <div className="timeline-right">
                  {/* Mobile-only company header, hidden on desktop since .timeline-left already shows it */}
                  <div className="timeline-mobile-meta">
                    <h3 className="timeline-company">{exp.company}</h3>
                    <span
                      className="timeline-tag"
                      style={{
                        background: i % 2 === 0 ? "#EEF3FF" : "#FFFBEB",
                        color: i % 2 === 0 ? "#1A56DB" : "#D97706",
                      }}
                    >
                      {exp.tag}
                    </span>
                    <p className="timeline-period">{exp.period}</p>
                  </div>

                  <h4
                    style={{
                      fontFamily: "Syne, sans-serif",
                      fontWeight: 700,
                      fontSize: 17,
                      color: "#0D1117",
                      marginBottom: 8,
                    }}
                  >
                    {exp.role}
                  </h4>
                  <p
                    style={{
                      fontSize: 13,
                      lineHeight: 1.7,
                      color: "#6B7280",
                      fontFamily: "DM Sans, sans-serif",
                    }}
                  >
                    {exp.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .timeline-line {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          top: 24px;
          bottom: 24px;
          width: 1px;
          background: linear-gradient(to bottom, #1a56db, #fbbf24);
          opacity: 0.2;
        }

        .timeline-row {
          display: grid;
          grid-template-columns: 1fr 60px 1fr;
          gap: 0;
          align-items: start;
        }

        .timeline-left {
          text-align: right;
          padding-right: 32px;
          padding-top: 4px;
        }

        .timeline-company {
          font-family: Syne, sans-serif;
          font-weight: 700;
          font-size: 17px;
          color: #0d1117;
          margin-bottom: 4px;
        }

        .timeline-tag {
          display: inline-block;
          padding: 3px 10px;
          border-radius: 999px;
          font-family: Syne, sans-serif;
          font-weight: 600;
          font-size: 11px;
          margin-bottom: 6px;
        }

        .timeline-period {
          font-size: 12px;
          color: #9ca3af;
          font-family: "DM Sans", sans-serif;
        }

        .timeline-dot-wrap {
          display: flex;
          justify-content: center;
          padding-top: 4px;
        }

        .timeline-dot {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 3px solid #f8f9fc;
          flex-shrink: 0;
        }

        .timeline-right {
          padding-left: 32px;
          padding-top: 4px;
        }

        .timeline-mobile-meta {
          display: none;
        }

        /* Mobile: collapse to a left-aligned single column,
           line + dots move to the left edge, meta info moves
           into the right column above the role */
        @media (max-width: 720px) {
          .timeline-line {
            left: 9px;
            transform: none;
          }

          .timeline-row {
            grid-template-columns: 20px 1fr;
            column-gap: 16px;
          }

          .timeline-left {
            display: none;
          }

          .timeline-right {
            padding-left: 0;
          }

          .timeline-mobile-meta {
            display: block;
            text-align: left;
            margin-bottom: 10px;
          }
        }
      `}</style>
    </section>
  );
}