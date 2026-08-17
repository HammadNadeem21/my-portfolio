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
      className="min-h-screen flex flex-col justify-center relative pt-28 pb-16"
    >
      <motion.div
        className="section-container flex flex-col-reverse lg:flex-row items-center text-center lg:text-left gap-10 lg:gap-16 justify-between mx-auto w-full max-w-300 px-4 sm:px-8"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Text Content */}
        <div className="flex-1 flex flex-col items-center lg:items-start">
          {/* Status Badge */}
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-[rgba(124,58,237,0.1)] border border-[rgba(124,58,237,0.3)] text-xs sm:text-sm text-(--accent-color) font-medium mb-6"
          >
            <span className="status-dot" />
            Available for freelance projects
          </motion.div>

          {/* Heading */}
          <motion.div variants={item}>
            <h1
              className="text-[clamp(2.2rem,7vw,4.5rem)] font-black tracking-tighter leading-[1.05] m-0"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">Hammad</span>
            </h1>
            <h2
              className="text-[clamp(1.1rem,2.8vw,1.65rem)] font-normal text-(--text-secondary) mt-3 tracking-tighter max-w-162.5"
            >
              Full-Stack Developer — Next.js, TypeScript & Agentic AI Workflows
            </h2>
          </motion.div>

          {/* Bio */}
          <motion.p
            variants={item}
            className="text-[1rem] sm:text-[1.1rem] text-(--text-secondary) max-w-145 leading-relaxed mt-5 mb-8"
          >
            I build production-grade web apps — from multi-tenant SaaS platforms
            with role-based access control to AI-integrated tools using the OpenAI SDK.
            Currently exploring Agentic AI and autonomous workflows.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="flex gap-4 flex-wrap justify-center lg:justify-start w-full"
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
          className="relative shrink-0"
        >
          <div
            className="w-50 h-50 sm:w-65 sm:h-65 lg:w-75 lg:h-75 rounded-full p-1 bg-(--accent-gradient) relative"
          >
            <div
              className="w-full h-full rounded-full overflow-hidden bg-background"
            >
              <Image
                src="/assets/me.jpeg"
                alt="Hammad Nadeem"
                width={300}
                height={300}
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </div>
          {/* Glow behind avatar */}
          <div
            className="absolute -inset-5 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.2),transparent_70%)] blur-[30px] -z-1"
          />
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        variants={item}
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="mt-8 flex justify-center"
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
