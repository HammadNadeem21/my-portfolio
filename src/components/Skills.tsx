"use client";

import { motion } from "framer-motion";
import AnimatedCard from "./AnimatedCard";

const skillCategories = [
  {
    title: "Frontend",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    skills: ["JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS", "HTML/CSS"],
    color: "var(--accent-color)",
  },
  {
    title: "Backend",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" /><rect x="2" y="14" width="20" height="8" rx="2" /><line x1="6" y1="6" x2="6.01" y2="6" /><line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    ),
    skills: ["Node.js", "Express.js", "Python", "FastAPI", "MongoDB", "REST APIs", "Supabase"],
    color: "var(--accent-color)",
  },
  {
    title: "AI & Agentic Workflows",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
    skills: ["OpenAI SDK", "Agentic AI", "Generative AI", "Prompt Engineering"],
    color: "var(--accent-color)",
  },
  {
    title: "Tools & Others",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
    skills: ["Git/GitHub", "Vercel", "Supabase", "PostgreSQL", "MongoDB Atlas", "RBAC"],
    color: "var(--accent-color)",
  },
  {
    title: "CMS Platforms",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line>
      </svg>
    ),
    skills: ["Wordpress", "Squarespace"],
    color: "var(--accent-color)",
  }

];

export default function Skills() {
  return (
    <section id="skills" className="py-[var(--section-gap)]">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p
            className="text-sm font-semibold uppercase tracking-[0.15em] text-[var(--accent-color)] mb-3"
          >
            Skills & Expertise
          </p>
          <h2 className="section-title">
            Technologies I{" "}
            <span className="gradient-text">work with</span>
          </h2>
        </motion.div>

        {/* Skill Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
        >
          {skillCategories.map((category, i) => (
            <AnimatedCard
              key={category.title}
              className="glass-card p-6 sm:p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
            >
              {/* Category Header */}
              <div
                className="flex items-center gap-3 mb-5 sm:mb-6"
              >
                <div
                  className="w-10 h-10 rounded-[10px] flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${category.color} 15%, transparent)`,
                    color: category.color,
                  }}
                >
                  {category.icon}
                </div>
                <h3
                  className="text-base sm:text-[1.15rem] font-bold m-0"
                >
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div
                className="flex flex-wrap gap-2"
              >
                {category.skills.map((skill, j) => (
                  <motion.span
                    key={skill}
                    className="skill-pill text-xs sm:text-sm px-3 py-1.5"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + j * 0.05, duration: 0.3 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
