"use client";

import { MotionConfig } from "motion/react";

// Client wrapper so layout.tsx can stay a server component.
// reducedMotion="user": motion skips transform animations when the OS asks for less motion.
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
