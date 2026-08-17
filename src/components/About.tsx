"use client";

import { motion } from "framer-motion";
import AnimatedCard from "./AnimatedCard";

const stats = [
  { value: "1+", label: "Years Building" },
  { value: "9+", label: "Projects Shipped" },
  { value: "4+", label: "Client Engagements" },
  { value: "12+", label: "Technologies" },
];

export default function About() {
  return (
    <section id="about" className="py-[var(--section-gap)]">
      <div className="section-container">
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
        >
          {/* Left – Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p
              className="text-sm font-semibold uppercase tracking-[0.15em] text-[var(--accent-color)] mb-3"
            >
              About Me
            </p>
            <h2 className="section-title mb-6">
              Still studying{" "}
              <span className="gradient-text">Already shipping</span>
            </h2>
            <p
              className="text-[var(--text-secondary)] leading-relaxed text-lg mb-5"
            >
              I'm a full-stack developer based in Karachi, Pakistan, currently pursuing
              a BS in Software Engineering while working as an independent software
              consultant. I specialize in Next.js, TypeScript, and integrating AI — from
              multi-tenant SaaS platforms with role-based access control to OpenAI-powered
              tools like resume analyzers and AI-driven builders.
            </p>
            <p
              className="text-[var(--text-secondary)] leading-relaxed text-lg"
            >
              Outside client work, I build independent products end-to-end — handling
              everything from database architecture to deployment. Currently deepening
              my focus on Agentic AI and autonomous workflows.
            </p>
          </motion.div>

          {/* Right – Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="grid grid-cols-2 gap-5"
          >
            {stats.map((stat, i) => (
              <AnimatedCard
                key={stat.label}
                className="glass-card p-8 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div
                  className="gradient-text text-5xl font-black tracking-tighter leading-none mb-2"
                >
                  {stat.value}
                </div>
                <div
                  className="text-[var(--text-secondary)] text-sm font-medium"
                >
                  {stat.label}
                </div>
              </AnimatedCard>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
