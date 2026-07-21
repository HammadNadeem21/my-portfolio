"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "25+", label: "Projects Completed" },
  { value: "15+", label: "Happy Clients" },
  { value: "10+", label: "Technologies" },
];

export default function About() {
  return (
    <section id="about" style={{ paddingTop: "var(--section-gap)", paddingBottom: "var(--section-gap)" }}>
      <div className="section-container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            alignItems: "center",
          }}
          className="about-grid"
        >
          {/* Left – Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p
              style={{
                fontSize: "0.85rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                color: "var(--accent-color)",
                marginBottom: "0.75rem",
              }}
            >
              About Me
            </p>
            <h2 className="section-title" style={{ marginBottom: "1.5rem" }}>
              Turning ideas into{" "}
              <span className="gradient-text">digital reality</span>
            </h2>
            <p
              style={{
                color: "var(--text-secondary)",
                lineHeight: 1.8,
                fontSize: "1.05rem",
                marginBottom: "1.25rem",
              }}
            >
              I&apos;m a passionate full-stack developer based in Pakistan, specializing
              in building exceptional digital experiences. With a strong foundation in
              both frontend and backend technologies, I create applications that are
              not only visually stunning but also performant and scalable.
            </p>
            <p
              style={{
                color: "var(--text-secondary)",
                lineHeight: 1.8,
                fontSize: "1.05rem",
              }}
            >
              When I&apos;m not coding, you&apos;ll find me exploring new technologies,
              contributing to open-source projects, or sharing knowledge with the
              developer community.
            </p>
          </motion.div>

          {/* Right – Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1.25rem",
            }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="glass-card"
                style={{
                  padding: "2rem 1.5rem",
                  textAlign: "center",
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div
                  className="gradient-text"
                  style={{
                    fontSize: "2.5rem",
                    fontWeight: 900,
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                    marginBottom: "0.5rem",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.85rem",
                    fontWeight: 500,
                  }}
                >
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <style jsx global>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
