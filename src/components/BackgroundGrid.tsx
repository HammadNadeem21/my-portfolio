"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function BackgroundGrid() {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [beamPos, setBeamPos] = useState({ x: 20, y: 30 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Drifting light beam animation loop
    let angle = 0;
    const interval = setInterval(() => {
      angle += 0.02;
      const x = 50 + Math.sin(angle) * 35;
      const y = 50 + Math.cos(angle * 0.7) * 35;
      setBeamPos({ x, y });
    }, 50);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(interval);
    };
  }, []);

  // Generate glowing grid points for background boxes
  const glowingGridNodes = [
    { top: "15%", left: "10%", delay: 0, duration: 4 },
    { top: "35%", left: "85%", delay: 1.5, duration: 5 },
    { top: "60%", left: "20%", delay: 3, duration: 4.5 },
    { top: "80%", left: "75%", delay: 0.8, duration: 6 },
    { top: "45%", left: "50%", delay: 2, duration: 5 },
  ];

  return (
    <>
      {/* Dynamic Background Grid Pattern */}
      <div className="grid-overlay" />

      {/* Drifting Ambient Grid Scan Beam */}
      <div
        className="grid-scan-beam"
        style={{
          background: `radial-gradient(700px circle at ${beamPos.x}% ${beamPos.y}%, rgba(168, 85, 247, 0.12), rgba(6, 182, 212, 0.05) 50%, transparent 80%)`,
        }}
      />

      {/* Interactive Cursor Spotlight on Background Grid Boxes */}
      <div
        className="grid-mouse-spotlight"
        style={{
          background: `radial-gradient(550px circle at ${mousePos.x}px ${mousePos.y}px, rgba(168, 85, 247, 0.18), rgba(6, 182, 212, 0.08) 40%, transparent 80%)`,
        }}
      />

      {/* Glowing Grid Box Nodes across the website */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {glowingGridNodes.map((node, i) => (
          <motion.div
            key={i}
            className="absolute w-16 h-16 rounded-lg border border-[rgba(168,85,247,0.4)] bg-[rgba(168,85,247,0.08)] shadow-[0_0_25px_rgba(168,85,247,0.3)]"
            style={{ top: node.top, left: node.left }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: [0.1, 0.7, 0.1],
              scale: [0.9, 1.05, 0.9],
            }}
            transition={{
              duration: node.duration,
              delay: node.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </>
  );
}
