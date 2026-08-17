"use client";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import BackgroundGrid from "../components/BackgroundGrid";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const [activeSection, setActiveSection] = useState("");
  const sections = ["hero", "about", "skills", "projects", "experience", "contact"];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const sectionId of sections) {
        const section = document.getElementById(sectionId);
        if (section && section.offsetTop <= scrollPosition && section.offsetTop + section.offsetHeight > scrollPosition) {
          setActiveSection(sectionId);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <>
      {/* Animated Background */}
      <div className="gradient-mesh" />
      <div className="noise-overlay" />
      <BackgroundGrid />

      {/* Navigation */}
      <Navbar />

      {/* Scroll Indicator */}
      <div className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 flex-col gap-3 z-50">
        {sections.map((sectionId) => (
          <a
            key={sectionId}
            href={`#${sectionId}`}
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background: activeSection === sectionId ? "var(--accent-color)" : "rgba(255,255,255,0.2)",
              boxShadow: activeSection === sectionId ? "0 0 15px var(--accent-color)" : "none",
              transition: "all 0.3s ease",
              border: activeSection === sectionId ? "2px solid var(--accent-color)" : "none",
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <main>
        <Hero />
        <div className="glow-line" />
        <About />
        <div className="glow-line" />
        <Skills />
        <div className="glow-line" />
        <Projects />
        <div className="glow-line" />
        <Experience />
        <div className="glow-line" />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}

