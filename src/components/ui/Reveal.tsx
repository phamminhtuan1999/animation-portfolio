"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { revealVariants } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  id?: string;
  /** Render as a different element (defaults to a section). */
  as?: "section" | "div" | "footer";
}

/**
 * Scroll-reveal wrapper: fades + slides its children up as they enter the
 * viewport, once. Mirrors the prototype's IntersectionObserver with a
 * -120px root margin so reveals trigger slightly before full entry.
 */
export function Reveal({ children, className, id, as = "section" }: RevealProps) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      id={id}
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -120px 0px" }}
    >
      {children}
    </MotionTag>
  );
}
