"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
} as const;

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
} as const;

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        paddingTop: "6rem",
        paddingBottom: "4rem",
      }}
    >
      <motion.div
        className="section-container"
        variants={container}
        initial="hidden"
        animate="show"
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          textAlign: "left",
          gap: "4rem",
          justifyContent: "space-between",
          margin: "0 auto",
          width: "100%",
          maxWidth: "1200px", // Assuming this is your standard container width
          padding: "0 2rem",
        }}
      >
        {/* Text Content */}
        <div style={{ flex: 1 }}>
          {/* Status Badge */}
          <motion.div
            variants={item}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.5rem 1.25rem",
              borderRadius: "999px",
              background: "rgba(124, 58, 237, 0.1)",
              border: "1px solid rgba(124, 58, 237, 0.3)",
              fontSize: "0.85rem",
              color: "var(--accent-color)",
              fontWeight: 500,
              marginBottom: "1.5rem",
            }}
          >
            <span className="status-dot" />
            Available for work
          </motion.div>

          {/* Heading */}
          <motion.div variants={item}>
            <h1
              style={{
                fontSize: "clamp(2.5rem, 8vw, 5rem)",
                fontWeight: 900,
                letterSpacing: "-0.04em",
                lineHeight: 1.05,
                margin: 0,
              }}
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">Hammad</span>
            </h1>
            <h2
              style={{
                fontSize: "clamp(1.2rem, 3vw, 1.75rem)",
                fontWeight: 400,
                color: "var(--text-secondary)",
                marginTop: "0.75rem",
                letterSpacing: "-0.01em",
              }}
            >
              Full-Stack Developer &amp; UI/UX Enthusiast
            </h2>
          </motion.div>

          {/* Bio */}
          <motion.p
            variants={item}
            style={{
              fontSize: "1.1rem",
              color: "var(--text-secondary)",
              maxWidth: 580,
              lineHeight: 1.7,
              marginTop: "1.5rem",
              marginBottom: "2rem",
            }}
          >
            I craft beautiful, performant web experiences with modern technologies.
            Passionate about clean code, pixel-perfect design, and meaningful
            interactions.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
            }}
          >
            <motion.a
              href="#projects"
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
              </svg>
              View Projects
            </motion.a>
            <motion.a
              href="#contact"
              className="btn-outline"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
              </svg>
              Get in Touch
            </motion.a>
          </motion.div>
        </div>

        {/* Avatar with glow ring */}
        <motion.div
          variants={item}
          style={{ position: "relative" }}
        >
          <div
            style={{
              width: 300,
              height: 300,
              borderRadius: "50%",
              padding: 3,
              background: "var(--accent-gradient)",
              position: "relative",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                overflow: "hidden",
                background: "var(--bg-primary)",
              }}
            >
              <Image
                src="/avatar.png"
                alt="Hammad Nadeem"
                width={300}
                height={300}
                style={{ objectFit: "cover", width: "100%", height: "100%" }}
                priority
              />
            </div>
          </div>
          {/* Glow behind avatar */}
          <div
            style={{
              position: "absolute",
              inset: -20,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(124,58,237,0.2), transparent 70%)",
              filter: "blur(30px)",
              zIndex: -1,
            }}
          />
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        variants={item}
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        style={{ marginTop: "2rem", display: "flex", justifyContent: "center" }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--text-muted)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="7 13 12 18 17 13" />
          <polyline points="7 6 12 11 17 6" />
        </svg>
      </motion.div>
    </section>
  );
}
