"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { premiumSpringOptions } from "@/lib/motion";

/** Internal routes get client-side navigation; external/mailto stay <a>. */
const MotionLink = motion.create(Link);

interface MagneticPillProps {
  href: string;
  children: ReactNode;
  className?: string;
}

/** Distance (px) beyond the element's radius where the magnet engages. */
const FIELD = 40;
/** How strongly the pill leans toward the cursor. */
const PULL = 0.35;

/**
 * Magnetic pill: leans toward the cursor when it's within a 40px field,
 * snapping back to center on release. Movement runs through the premium
 * spring for the handcrafted feel.
 */
export function MagneticPill({ href, children, className }: MagneticPillProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const x = useSpring(mvX, premiumSpringOptions);
  const y = useSpring(mvY, premiumSpringOptions);

  useEffect(() => {
    function onMove(e: MouseEvent) {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const reach = Math.max(r.width, r.height) / 2 + FIELD;
      if (Math.hypot(dx, dy) < reach) {
        mvX.set(dx * PULL);
        mvY.set(dy * PULL);
      } else {
        mvX.set(0);
        mvY.set(0);
      }
    }
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mvX, mvY]);

  const Tag = href.startsWith("/") ? MotionLink : motion.a;

  return (
    <Tag ref={ref} href={href} className={className} style={{ x, y }}>
      {children}
    </Tag>
  );
}
