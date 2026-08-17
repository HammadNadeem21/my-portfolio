"use client";

import React, { useRef, useState } from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface AnimatedCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  showOrbs?: boolean;
  showGrid?: boolean;
}

export default function AnimatedCard({
  children,
  className = "",
  glowColor = "rgba(168, 85, 247, 0.2)",
  showOrbs = true,
  showGrid = true,
  ...props
}: AnimatedCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      {/* Background Animated Layers */}
      <div className="animated-box-bg">
        {/* Subtle grid pattern background */}
        {showGrid && <div className="card-grid-bg" />}

        {/* Floating gradient mesh orbs */}
        {showOrbs && (
          <>
            <div className="card-orb-1" />
            <div className="card-orb-2" />
          </>
        )}

        {/* Interactive Spotlight Glow */}
        <div
          className="card-spotlight"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, ${glowColor}, rgba(6, 182, 212, 0.08) 40%, transparent 80%)`,
          }}
        />
      </div>

      {/* Card Content Layer */}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
