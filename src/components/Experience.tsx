"use client";

import { motion } from "framer-motion";
import AnimatedCard from "./AnimatedCard";

const experiences = [
  {
    role: "Junior Developer (Cross-Stack)",
    company: "I Mark Place",
    period: "May 2026 – Present",
    description:
      "Hired as a cross-stack developer, expected to contribute across varying tech stacks based on project needs. Delivering client websites with custom styling, layout fixes, and third-party integrations across multiple platforms.",
    technologies: ["Cross-Stack", "Full-stack"],
  },
  {
    role: "Independent Software Consultant",
    company: "Self-Employed, Karachi",
    period: "May 2025 – Present",
    description:
      "Working as an independent Next.js developer, delivering client websites including a 6-language platform with full RTL support for Urdu and Arabic. Building PHP-based backend forms with validation and email delivery across production sites.",
    technologies: ["Next.js", "PHP", "TypeScript", "i18n/RTL"],
  },

];

export default function Experience() {
  return (
    <section id="experience" className="py-(--section-gap)">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[var(--accent-color)] mb-3">
            Career Path
          </p>
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div className="max-w-200 mx-auto relative">
          {/* Timeline Line */}
          <div
            className="absolute left-3.75 top-5 bottom-5 w-0.5 bg-gradient-to-b from-[var(--accent-color)] to-transparent opacity-30 z-0"
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative pl-8 sm:pl-12 mb-8 sm:mb-12"
            >
              {/* Timeline Dot */}
              <div
                className="absolute left-[6px] top-[10px] w-5 h-5 rounded-full bg-[var(--bg-primary)] border-[3px] border-[var(--accent-color)] shadow-[0_0_10px_var(--accent-color)] z-10"
              />

              <AnimatedCard
                whileHover={{ y: -5 }}
                className="glass-card p-5 sm:p-8 rounded-2xl border border-white/10"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-4 mb-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold">{exp.role}</h3>
                    <p className="text-[var(--accent-color)] text-sm sm:text-base font-semibold mt-1">{exp.company}</p>
                  </div>
                  <span className="text-xs text-[var(--text-muted)] px-3 sm:px-4 py-1 sm:py-1.5 bg-white/5 rounded-lg border border-white/10 font-semibold whitespace-nowrap self-start sm:self-auto">
                    {exp.period}
                  </span>
                </div>
                <p className="text-[var(--text-secondary)] text-sm sm:text-[0.95rem] leading-relaxed mb-5 sm:mb-6">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="text-xs px-2.5 sm:px-3 py-1 rounded-full bg-[rgba(168,85,247,0.1)] text-[var(--accent-color)] font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </AnimatedCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

  );
}
