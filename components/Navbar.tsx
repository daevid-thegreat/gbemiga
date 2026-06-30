"use client";
import { useState, useEffect } from "react";

const links = ["Home", "About", "Service", "Resume", "Project", "Contact"];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 820);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const go = (link: string) => {
    setActive(link);
    setMenuOpen(false);
    const el = document.getElementById(link.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 20,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 100,
        width: "min(960px, 92vw)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "6px 8px",
          borderRadius: 999,
          background: scrolled ? "rgba(13,17,23,0.96)" : "#0D1117",
          backdropFilter: "blur(16px)",
          boxShadow: "0 4px 32px rgba(0,0,0,0.3)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <span
          style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 800,
            fontSize: 13,
            color: "#FBBF24",
            letterSpacing: "0.08em",
            padding: "8px 16px",
            whiteSpace: "nowrap",
          }}
        >
          Gbemiga
        </span>

        {/* Desktop links */}
        {!isMobile && (
          <div style={{ display: "flex", gap: 2 }}>
            {links.map((link) => (
              <button
                key={link}
                onClick={() => go(link)}
                style={{
                  padding: "8px 18px",
                  borderRadius: 999,
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: "pointer",
                  border: "none",
                  transition: "all 0.2s",
                  whiteSpace: "nowrap",
                  background:
                    active === link
                      ? link === "Home"
                        ? "#1A56DB"
                        : "rgba(255,255,255,0.1)"
                      : "transparent",
                  color: active === link ? "#fff" : "rgba(255,255,255,0.55)",
                }}
              >
                {link}
              </button>
            ))}
          </div>
        )}

        {!isMobile ? (
          <button
            onClick={() => go("Contact")}
            style={{
              padding: "8px 20px",
              borderRadius: 999,
              background: "#FBBF24",
              color: "#0D1117",
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: 12,
              cursor: "pointer",
              border: "none",
              transition: "opacity 0.2s",
              whiteSpace: "nowrap",
            }}
          >
            Hire Me
          </button>
        ) : (
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: menuOpen ? "rgba(255,255,255,0.1)" : "transparent",
              border: "none",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 4,
              flexShrink: 0,
            }}
          >
            <span
              style={{
                width: 16,
                height: 2,
                background: "#fff",
                borderRadius: 2,
                transition: "transform 0.2s",
                transform: menuOpen ? "translateY(3px) rotate(45deg)" : "none",
              }}
            />
            <span
              style={{
                width: 16,
                height: 2,
                background: "#fff",
                borderRadius: 2,
                transition: "transform 0.2s",
                transform: menuOpen ? "translateY(-3px) rotate(-45deg)" : "none",
              }}
            />
          </button>
        )}
      </div>

      {/* Mobile dropdown */}
      {isMobile && menuOpen && (
        <div
          style={{
            marginTop: 8,
            padding: 8,
            borderRadius: 20,
            background: "rgba(13,17,23,0.98)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 4px 32px rgba(0,0,0,0.3)",
            border: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {links.map((link) => (
            <button
              key={link}
              onClick={() => go(link)}
              style={{
                padding: "12px 18px",
                borderRadius: 14,
                fontFamily: "Syne, sans-serif",
                fontWeight: 600,
                fontSize: 14,
                cursor: "pointer",
                border: "none",
                textAlign: "left",
                background:
                  active === link
                    ? link === "Home"
                      ? "#1A56DB"
                      : "rgba(255,255,255,0.1)"
                    : "transparent",
                color: active === link ? "#fff" : "rgba(255,255,255,0.55)",
              }}
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => go("Contact")}
            style={{
              marginTop: 4,
              padding: "12px 18px",
              borderRadius: 14,
              background: "#FBBF24",
              color: "#0D1117",
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: 13,
              cursor: "pointer",
              border: "none",
              textAlign: "center",
            }}
          >
            Hire Me
          </button>
        </div>
      )}
    </nav>
  );
}