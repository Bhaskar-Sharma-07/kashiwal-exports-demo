"use client";

import { motion, useScroll } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      className="showroom-progress fixed top-0 left-0 z-[120] h-px w-full bg-[#C59348]"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
