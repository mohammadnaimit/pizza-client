"use client";

import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ y: 16 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.42, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
