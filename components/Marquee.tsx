export default function Marquee() {
  const items = [
    "Brand Identity", "Logofolio", "Brand Strategy",
    "Social Media Flyers", "Print Design", "Creative Direction",
    "Brand Merch", "User Research", "AI Specialist", "UX Design",
  ];
  const doubled = [...items, ...items];

  return (
    <div style={{ background: "#1A56DB", overflow: "hidden", padding: "14px 0" }}>
      <div className="marquee-inner">
        {doubled.map((item, i) => (
          <span
            key={i}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              marginRight: 32,
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: 13,
              color: "#fff",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            {item}
            <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 8 }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
