"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  index?: number; // position in its section, top→bottom then left→right
  as?: "div" | "span"; // span for places where a div isn't valid HTML (inside a <p>)
  delay?: number;
}

const STAGGER = 0.08;
const EASE_OUT = [0.16, 0.84, 0.24, 1] as const;

// Prototype `.rv [data-rv]`: from slightly left and below, blurred → sharp.
const VARIANTS: Variants = {
  hidden: { opacity: 0, x: -18, y: 30, filter: "blur(6px)" },
  // filter "none" at the end: a leftover blur(0px) would still break backdrop-blur inside
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    filter: "blur(0px)",
    transitionEnd: { filter: "none" },
  },
};

// Same trigger as the prototype: 8% of the element visible, ignoring the bottom 6% of the screen.
const VIEWPORT = {
  once: true,
  amount: 0.08,
  margin: "0px 0px -6% 0px",
} as const;

export default function Reveal({
  children,
  className,
  index = 0,
  delay = 0,
  as = "div",
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  // Exposed as data-in-view so CSS children can start their own animation (heatmap cells)
  const [isInView, setIsInView] = useState(false);
  const MotionTag = as === "span" ? motion.span : motion.div;

  return (
    <MotionTag
      className={className}
      variants={VARIANTS}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      onViewportEnter={() => setIsInView(true)}
      data-in-view={isInView}
      // MotionConfig only stops transforms: duration 0 also skips the fade and the blur
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 1, ease: EASE_OUT, delay: delay + index * STAGGER }
      }
    >
      {children}
    </MotionTag>
  );
}
