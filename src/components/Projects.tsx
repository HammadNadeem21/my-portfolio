"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedCard from "./AnimatedCard";
import { projects } from "@/data/projects";
// const projects = [
//   {
//     title: "E-Commerce Dashboard",
//     description:
//       "A full-featured analytics dashboard for e-commerce businesses with real-time sales tracking, inventory management, and performance insights.",
//     image: "/project-1.png",
//     tags: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
//     liveUrl: "#",
//     githubUrl: "#",
//   },
//   {
//     title: "Social Platform",
//     description:
//       "A modern social media platform with real-time messaging, story features, and a dynamic content feed built for scalability.",
//     image: "/project-2.png",
//     tags: ["React", "Node.js", "MongoDB", "Socket.io"],
//     liveUrl: "#",
//     githubUrl: "#",
//   },
//   {
//     title: "SaaS Analytics",
//     description:
//       "A comprehensive SaaS analytics tool providing user behavior insights, conversion tracking, and customizable reporting dashboards.",
//     image: "/project-3.png",
//     tags: ["Next.js", "Python", "Redis", "Docker"],
//     liveUrl: "#",
//     githubUrl: "#",
//   },
// ];

export default function Projects() {
  return (
    <section id="projects" className="py-[var(--section-gap)]">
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
            Featured Work
          </p>
          <h2 className="section-title">
            Projects I&apos;ve{" "}
            <span className="gradient-text">built</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            A selection of projects that showcase my skills and passion for creating
            exceptional digital experiences.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, i) => (
            <AnimatedCard
              key={project.title}
              className="project-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" }}
            >
              {/* Image */}
              <div className="project-card-image">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={375}
                  className="w-full h-full object-cover transition-transform duration-600 ease-out hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6">
                <h3
                  className="text-[1.1rem] sm:text-[1.2rem] font-bold mb-3 tracking-tighter"
                >
                  {project.title}
                </h3>
                <p
                  className="text-[var(--text-secondary)] text-sm leading-relaxed mb-5"
                >
                  {project.description}
                </p>

                {/* Tags */}
                <div
                  className="flex flex-wrap gap-2 mb-5"
                >
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-[rgba(168,85,247,0.1)] text-[var(--accent-color)] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div
                  className="flex gap-4"
                >
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--text-primary)]"
                      target="_blank"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                      Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--text-primary)]"
                      target="_blank"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      Source Code
                    </a>
                  )}
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
