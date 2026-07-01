"use client";

import { useEffect, useState } from "react";

function useIsMobile(breakpoint = 640) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia(`(max-width: ${breakpoint}px)`).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [breakpoint]);

  return isMobile;
}

export default function Footer() {
  const isMobile = useIsMobile();

  const navLinks = ["About", "Service", "Resume", "Project"];
  const socials = [
    { label: "Be", title: "Behance", href: "https://behance.net" },
    { label: "@", title: "Gmail", href: "mailto:akinbiola.daniel@gmail.com" },
    { label: "W", title: "WhatsApp", href: "https://wa.me/2348121212934" },
  ];

  return (
    <footer
      style={{
        background: "#0D1117",
        marginTop: 8,
        width: "100%",
        maxWidth: "100vw",
        overflowX: "hidden",
        boxSizing: "border-box",
      }}
    >
      {/* CTA strip */}
      <div
        style={{
          borderBottom: "1px solid #21262D",
          padding: isMobile ? "32px 0" : "40px 0",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: isMobile ? "flex-start" : "space-between",
            alignItems: isMobile ? "flex-start" : "center",
            gap: isMobile ? 16 : 20,
            boxSizing: "border-box",
            width: "100%",
          }}
        >
          <h3
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
              color: "#fff",
              margin: 0,
            }}
          >
            Let&apos;s{" "}
            <span style={{ color: "#FBBF24" }}>Connect</span> there
          </h3>
          <a

            href="mailto:akinbiola.daniel@gmail.com"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "12px 24px",
              borderRadius: 999,
              background: "#FBBF24",
              color: "#0D1117",
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: 13,
              textDecoration: "none",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            Contact me ↗
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div
        className="container"
        style={{
          padding: isMobile ? "40px 24px" : "52px 24px",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "2fr 1fr 1fr",
          gap: isMobile ? 36 : 48,
          boxSizing: "border-box",
          width: "100%",
        }}
      >
        {/* Brand */}
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 800,
              fontSize: 14,
              color: "#FBBF24",
              letterSpacing: "0.12em",
              marginBottom: 16,
            }}
          >
            Gbemiga
          </div>
          <p
            style={{
              fontSize: 13,
              lineHeight: 1.75,
              color: "rgba(255,255,255,0.4)",
              fontFamily: "DM Sans, sans-serif",
              maxWidth: isMobile ? "100%" : 340,
              marginBottom: 20,
            }}
          >
            Every brand has a story that deserves to be seen and heard. I help brands
            define their identity, clarify their communication, and create visuals that
            leave a lasting impression. Ready to elevate your brand? Let&apos;s make
            your vision unforgettable.
          </p>

          {/* Social icons */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {socials.map((s) => (

              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                title={s.title}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "rgba(255,255,255,0.6)",
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 700,
                  fontSize: 12,
                  textDecoration: "none",
                  transition: "background 0.2s",
                  flexShrink: 0,
                }}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div style={{ minWidth: 0 }}>
          <h4
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: 12,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#1A56DB",
              marginBottom: 20,
            }}
          >
            Navigation
          </h4>
          <ul
            style={{
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              margin: 0,
              padding: 0,
            }}
          >
            {navLinks.map((l) => (
              <li key={l}>

                <a
                  href={`#${l.toLowerCase()}`}
                  style={{
                    fontSize: 13,
                    color: "rgba(255,255,255,0.45)",
                    fontFamily: "DM Sans, sans-serif",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div style={{ minWidth: 0 }}>
          <h4
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: 12,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#1A56DB",
              marginBottom: 20,
            }}
          >
            Contact
          </h4>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 12,
              fontSize: 13,
              color: "rgba(255,255,255,0.45)",
              fontFamily: "DM Sans, sans-serif",
              overflowWrap: "anywhere",
              wordBreak: "break-word",
            }}
          >
            <span>+234 8121 212 7934</span>
            <span>akinbiola.daniel@gmail.com</span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid #21262D" }}>
        <div
          className="container"
          style={{
            padding: "20px 24px",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: isMobile ? "flex-start" : "space-between",
            alignItems: isMobile ? "flex-start" : "center",
            gap: isMobile ? 8 : 12,
            boxSizing: "border-box",
            width: "100%",
          }}
        >
          <span
            style={{
              fontSize: 12,
              color: "rgba(255,255,255,0.25)",
              fontFamily: "DM Sans, sans-serif",
            }}
          >
            © 2026 Gbemiga Samson. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}