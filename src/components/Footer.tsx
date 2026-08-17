"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative z-2 border-t border-[var(--glass-border)] py-8">
      <div className="section-container flex flex-col md:flex-row justify-between items-center gap-4">
        <motion.a href="#hero" whileHover={{ scale: 1.05 }} className="block">
          <img src="/assets/logo.svg" alt="Logo" className="w-10 h-10" />
        </motion.a>
        <p className="text-[var(--text-muted)] text-sm">
          © {new Date().getFullYear()} Hammad Nadeem. Crafted with ❤️
        </p>
      </div>
    </footer>
  );
}
