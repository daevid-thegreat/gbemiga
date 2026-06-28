const services = [
  {
    title: "Brand Identity",
    icon: "🎨",
    desc: "Logo design, color systems, typography, and the full visual language that makes your brand unmistakable.",
    items: ["Logo & Icon Design", "Color Systems", "Typography", "Brand Guidelines"],
    accent: "#EEF3FF",
    iconBg: "#1A56DB",
  },
  {
    title: "Brand Strategy",
    icon: "♟️",
    desc: "Research-backed strategy so your identity has roots, not just aesthetics. Made for your specific business goals.",
    items: ["Full Branding Services", "Creative Direction", "Fast Delivery", "Business-First Design"],
    accent: "#FBBF24",
    iconBg: "#D97706",
    featured: true,
  },
  {
    title: "Brand Comms",
    icon: "📣",
    desc: "Social media flyers, prints, and communication assets that speak your brand language across every channel.",
    items: ["Social Media Flyers", "Print Design", "Digital Campaigns", "Content Visuals"],
    accent: "#EEF3FF",
    iconBg: "#1A56DB",
  },
];

export default function Services() {
  return (
    <section id="service" className="section" style={{ background: "#0D1117" }}>
      <div className="container">

        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: 64,
            flexWrap: "wrap",
            gap: 24,
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div style={{ width: 32, height: 2, background: "#FBBF24" }} />
              <span
                style={{
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 700,
                  fontSize: 12,
                  letterSpacing: "0.12em",
                  color: "#FBBF24",
                  textTransform: "uppercase",
                }}
              >
                What I Do
              </span>
            </div>
            <h2
              style={{
                fontFamily: "Syne, sans-serif",
                fontWeight: 800,
                fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
                color: "#fff",
                lineHeight: 1.15,
              }}
            >
              My{" "}
              <span style={{ color: "#FBBF24" }}>Services</span>
            </h2>
          </div>
          <p
            style={{
              fontSize: 14,
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.45)",
              fontFamily: "DM Sans, sans-serif",
              maxWidth: 380,
            }}
          >
            Your brand isn&apos;t just what it looks like — it&apos;s how it speaks. I design
            communication assets that tell clearer, stronger, and more confident stories.
          </p>
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
          }}
        >
          {services.map((s) => (
            <div
              key={s.title}
              style={{
                padding: 28,
                borderRadius: 20,
                background: s.featured ? "#FBBF24" : "#161B22",
                border: s.featured ? "none" : "1px solid #21262D",
                display: "flex",
                flexDirection: "column",
                gap: 20,
                transition: "transform 0.2s",
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: s.featured ? "rgba(0,0,0,0.12)" : "#21262D",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                }}
              >
                {s.icon}
              </div>

              <div>
                <h3
                  style={{
                    fontFamily: "Syne, sans-serif",
                    fontWeight: 700,
                    fontSize: 18,
                    color: s.featured ? "#0D1117" : "#fff",
                    marginBottom: 8,
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    lineHeight: 1.65,
                    color: s.featured ? "rgba(13,17,23,0.65)" : "rgba(255,255,255,0.45)",
                    fontFamily: "DM Sans, sans-serif",
                  }}
                >
                  {s.desc}
                </p>
              </div>

              <ul style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: "auto" }}>
                {s.items.map((item) => (
                  <li
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      fontSize: 13,
                      fontFamily: "DM Sans, sans-serif",
                      color: s.featured ? "#0D1117" : "rgba(255,255,255,0.7)",
                    }}
                  >
                    <span
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: 6,
                        background: s.featured ? "rgba(0,0,0,0.1)" : "rgba(26,86,219,0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 10,
                        color: s.featured ? "#0D1117" : "#1A56DB",
                        flexShrink: 0,
                      }}
                    >
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              {/* 
              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "10px 18px",
                  borderRadius: 999,
                  background: s.featured ? "#0D1117" : "#1A56DB",
                  color: "#fff",
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 700,
                  fontSize: 12,
                  cursor: "pointer",
                  border: "none",
                  alignSelf: "flex-start",
                  marginTop: 4,
                }}
              >
                Get Started ↗
              </button> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
