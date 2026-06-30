"use client";
import { useState } from "react";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (email.trim()) {
      setSent(true);
      setEmail("");
      setTimeout(() => setSent(false), 3500);
    }
  };

  return (
    <section id="contact" className="section" style={{ background: "#fff" }}>
      <div className="container">
        <div
          style={{
            maxWidth: 640,
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "5px 14px",
              borderRadius: 999,
              background: "#EEF3FF",
              border: "1px solid rgba(26,86,219,0.2)",
              marginBottom: 24,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#1A56DB",
                display: "inline-block",
              }}
            />
            <span
              style={{
                fontSize: 12,
                fontFamily: "Syne, sans-serif",
                fontWeight: 600,
                color: "#1A56DB",
              }}
            >
              Let&apos;s work together
            </span>
          </div>

          <h2
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "#0D1117",
              lineHeight: 1.15,
              marginBottom: 14,
            }}
          >
            Have an Awesome{" "}
            <span style={{ color: "#1A56DB" }}>Project Idea?</span>{" "}
            <span
              style={{
                display: "block",
                color: "#FBBF24",
                fontStyle: "italic",
              }}
            >
              Let&apos;s Discuss
            </span>
          </h2>

          <p
            style={{
              fontSize: 14,
              color: "#6B7280",
              fontFamily: "DM Sans, sans-serif",
              lineHeight: 1.7,
              marginBottom: 36,
            }}
          >
            Drop your email and let&apos;s start the conversation. I respond within 24 hours.
          </p>

          {/* Input row */}
          <div
            style={{
              display: "flex",
              gap: 0,
              borderRadius: 999,
              border: "1.5px solid #E5E7EB",
              overflow: "hidden",
              background: "#F8F9FC",
              marginBottom: 20,
            }}
          >
            <div
              style={{
                width: 44,
                height: 52,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                paddingLeft: 16,
              }}
            >
              <span style={{ fontSize: 18 }}>✉️</span>
            </div>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              style={{
                flex: 1,
                padding: "0 16px",
                background: "transparent",
                border: "none",
                outline: "none",
                fontSize: 14,
                color: "#374151",
                fontFamily: "DM Sans, sans-serif",
              }}
            />
            <button
              onClick={handleSend}
              style={{
                padding: "0 28px",
                background: sent ? "#22C55E" : "#1A56DB",
                color: "#fff",
                fontFamily: "Syne, sans-serif",
                fontWeight: 700,
                fontSize: 13,
                cursor: "pointer",
                border: "none",
                transition: "background 0.3s",
                flexShrink: 0,
              }}
            >
              {sent ? "Sent ✓" : "Send"}
            </button>
          </div>

          {/* Trust badges */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 28,
              fontSize: 13,
              color: "#6B7280",
              fontFamily: "DM Sans, sans-serif",
              flexWrap: "wrap",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ color: "#FBBF24" }}>⭐</span>
              4.9/5 Average Ratings
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ color: "#1A56DB" }}>✔</span>
              Certified Brand Designer
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
