"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    role: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    period: "2023 – Present",
    description:
      "Leading frontend architecture for a SaaS platform serving 50K+ users. Improved Core Web Vitals by 40%.",
    technologies: ["React", "TypeScript", "Next.js", "GraphQL"],
  },
  {
    role: "Full-Stack Developer",
    company: "Digital Agency",
    period: "2022 – 2023",
    description:
      "Built e-commerce platforms and CMS solutions. Delivered 15+ projects on time with modern tech stacks.",
    technologies: ["Node.js", "React", "MongoDB", "AWS"],
  },
  {
    role: "Junior Developer",
    company: "StartupXYZ",
    period: "2021 – 2022",
    description:
      "Contributed to core product development. Learned agile and modern dev practices in a fast-paced environment.",
    technologies: ["JavaScript", "Python", "PostgreSQL", "Docker"],
  },
];

export default function Experience() {
  return (
    <section id="experience" style={{ paddingTop: "var(--section-gap)", paddingBottom: "var(--section-gap)" }}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <p style={{ fontSize: "0.85rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--accent-color)", marginBottom: "0.75rem" }}>
            Career Path
          </p>
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div style={{ maxWidth: 800, margin: "0 auto", position: "relative" }}>
          {/* Timeline Line */}
          <div 
            style={{ 
              position: "absolute", 
              left: "15px", 
              top: "20px", 
              bottom: "20px", 
              width: "2px", 
              background: "linear-gradient(to bottom, var(--accent-color), transparent)",
              opacity: 0.3,
              zIndex: 0
            }} 
          />
          
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              style={{ position: "relative", paddingLeft: "3rem", marginBottom: "3rem" }}
            >
              {/* Timeline Dot */}
              <div 
                style={{ 
                  position: "absolute", 
                  left: "6px", 
                  top: "10px", 
                  width: "20px", 
                  height: "20px", 
                  borderRadius: "50%", 
                  background: "var(--bg-primary)",
                  border: "3px solid var(--accent-color)",
                  boxShadow: "0 0 10px var(--accent-color)",
                  zIndex: 1
                }} 
              />
              
              <motion.div 
                whileHover={{ y: -5 }}
                className="glass-card" 
                style={{ padding: "2rem", borderRadius: "1rem", border: "1px solid rgba(255,255,255,0.1)" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", marginBottom: "1rem" }}>
                  <div>
                    <h3 style={{ fontSize: "1.25rem", fontWeight: 700, margin: 0 }}>{exp.role}</h3>
                    <p style={{ color: "var(--accent-color)", fontSize: "1rem", fontWeight: 600, margin: "0.25rem 0 0" }}>{exp.company}</p>
                  </div>
                  <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", padding: "0.4rem 1rem", background: "rgba(255,255,255,0.05)", borderRadius: "0.5rem", border: "1px solid rgba(255,255,255,0.1)", fontWeight: 600, whiteSpace: "nowrap" }}>
                    {exp.period}
                  </span>
                </div>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "1.5rem" }}>{exp.description}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {exp.technologies.map((tech) => (
                    <span key={tech} style={{ fontSize: "0.8rem", padding: "0.3rem 0.75rem", borderRadius: "999px", background: "rgba(168, 85, 247, 0.1)", color: "var(--accent-color)", fontWeight: 500 }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

  );
}
