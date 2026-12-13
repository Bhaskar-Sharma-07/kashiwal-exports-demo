"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const showroomEase = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.7,
        delay,
        ease: showroomEase,
      }}
    >
      {children}
    </motion.div>
  );
}
