"use client";

import { motion, MotionConfig } from "motion/react";

export default function Template({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.1, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}