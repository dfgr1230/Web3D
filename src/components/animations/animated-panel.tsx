"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedPanelProps {
  children: ReactNode;
  className?: string;
  show?: boolean;
  animation?:
    | "slideLeft"
    | "slideRight"
    | "slideUp"
    | "slideDown"
    | "fade"
    | "scale";
  duration?: number;
  delay?: number;
}

const panelAnimations = {
  slideLeft: {
    initial: { x: "100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "100%", opacity: 0 },
  },
  slideRight: {
    initial: { x: "-100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "-100%", opacity: 0 },
  },
  slideUp: {
    initial: { y: "100%", opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: "100%", opacity: 0 },
  },
  slideDown: {
    initial: { y: "-100%", opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: "-100%", opacity: 0 },
  },
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  scale: {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.8, opacity: 0 },
  },
};

export const AnimatedPanel = ({
  children,
  className = "",
  show = true,
  animation = "slideLeft",
  duration = 0.3,
  delay = 0,
}: AnimatedPanelProps) => {
  const selectedAnimation = panelAnimations[animation];

  return (
    <AnimatePresence mode="wait">
      {show && (
        <motion.div
          className={className}
          initial={selectedAnimation.initial}
          animate={selectedAnimation.animate}
          exit={selectedAnimation.exit}
          transition={{
            duration,
            delay,
            ease: "easeInOut",
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
