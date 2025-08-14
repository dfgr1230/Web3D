"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedListProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  animation?: "fadeIn" | "slideIn" | "scaleIn";
}

const listAnimations = {
  fadeIn: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  },
  slideIn: {
    initial: { opacity: 0, x: -30 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 30 },
  },
  scaleIn: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.8 },
  },
};

export const AnimatedList = ({
  children,
  className = "",
}: AnimatedListProps) => {
  return (
    <motion.div className={className}>
      <AnimatePresence mode="popLayout">{children}</AnimatePresence>
    </motion.div>
  );
};

interface AnimatedListItemProps {
  children: ReactNode;
  index?: number;
  className?: string;
  animation?: "fadeIn" | "slideIn" | "scaleIn";
  staggerDelay?: number;
}

export const AnimatedListItem = ({
  children,
  index = 0,
  className = "",
  animation = "fadeIn",
  staggerDelay = 0.1,
}: AnimatedListItemProps) => {
  const selectedAnimation = listAnimations[animation];

  return (
    <motion.div
      className={className}
      initial={selectedAnimation.initial}
      animate={selectedAnimation.animate}
      exit={selectedAnimation.exit}
      transition={{
        duration: 0.3,
        delay: index * staggerDelay,
        ease: "easeOut",
      }}
      layout
    >
      {children}
    </motion.div>
  );
};
