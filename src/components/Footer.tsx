"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer style={{ position: "relative", zIndex: 2, borderTop: "1px solid var(--glass-border)", paddingTop: "2rem", paddingBottom: "2rem" }}>
      <div className="section-container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <motion.a href="#hero" whileHover={{ scale: 1.05 }} style={{ fontSize: "1.25rem", fontWeight: 800, textDecoration: "none", letterSpacing: "-0.02em" }} className="gradient-text">
          HN.
        </motion.a>
        <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", margin: 0 }}>
          © {new Date().getFullYear()} Hammad Nadeem. Crafted with ❤️
        </p>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          {["GitHub", "LinkedIn", "Twitter"].map((s) => (
            <a key={s} href="#" style={{ color: "var(--text-muted)", fontSize: "0.85rem", textDecoration: "none", transition: "color 0.3s ease" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
