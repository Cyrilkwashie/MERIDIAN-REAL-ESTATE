"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { REVEAL_TRANSITION } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Stagger index for sibling reveals — 0.08s between each */
  index?: number;
};

export default function Reveal({
  children,
  className,
  delay = 0,
  index = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{
        ...REVEAL_TRANSITION,
        // Stagger children — 80ms apart feels editorial, not mechanical
        delay: delay + index * 0.08,
      }}
    >
      {children}
    </motion.div>
  );
}
