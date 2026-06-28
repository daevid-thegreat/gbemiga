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
          <div
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              top: 24,
              bottom: 24,
              width: 1,
              background: "linear-gradient(to bottom, #1A56DB, #FBBF24)",
              opacity: 0.2,
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            {experiences.map((exp, i) => (
              <div
                key={exp.company}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 60px 1fr",
                  gap: 0,
                  alignItems: "start",
                }}
              >
                {/* Left */}
                <div style={{ textAlign: "right", paddingRight: 32, paddingTop: 4 }}>
                  <h3
                    style={{
                      fontFamily: "Syne, sans-serif",
                      fontWeight: 700,
                      fontSize: 17,
                      color: "#0D1117",
                      marginBottom: 4,
                    }}
                  >
                    {exp.company}
                  </h3>
                  <span
                    style={{
                      display: "inline-block",
                      padding: "3px 10px",
                      borderRadius: 999,
                      background: i % 2 === 0 ? "#EEF3FF" : "#FFFBEB",
                      color: i % 2 === 0 ? "#1A56DB" : "#D97706",
                      fontFamily: "Syne, sans-serif",
                      fontWeight: 600,
                      fontSize: 11,
                      marginBottom: 6,
                    }}
                  >
                    {exp.tag}
                  </span>
                  <p
                    style={{
                      fontSize: 12,
                      color: "#9CA3AF",
                      fontFamily: "DM Sans, sans-serif",
                    }}
                  >
                    {exp.period}
                  </p>
                </div>

                {/* Dot */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    paddingTop: 4,
                  }}
                >
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      background: i === 1 ? "#FBBF24" : "#1A56DB",
                      border: "3px solid #F8F9FC",
                      boxShadow: `0 0 0 3px ${i === 1 ? "rgba(251,191,36,0.3)" : "rgba(26,86,219,0.3)"}`,
                      flexShrink: 0,
                    }}
                  />
                </div>

                {/* Right */}
                <div style={{ paddingLeft: 32, paddingTop: 4 }}>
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
    </section>
  );
}
