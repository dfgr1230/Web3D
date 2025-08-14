"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedButtonProps {
  children: ReactNode;
  variant?: "default" | "outline" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg";
  animation?: "scale" | "bounce" | "pulse" | "slide" | "none";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
  "data-test"?: string;
}

const buttonVariants = {
  default: "bg-blue-600 text-white hover:bg-blue-700",
  outline: "border border-gray-300 text-gray-700 hover:bg-gray-50",
  ghost: "text-gray-700 hover:bg-gray-100",
  destructive: "bg-red-600 text-white hover:bg-red-700",
};

const sizeVariants = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

const animationVariants = {
  scale: {
    hover: { scale: 1.05 },
    tap: { scale: 0.95 },
  },
  bounce: {
    hover: { y: -2 },
    tap: { y: 0 },
  },
  slide: {
    hover: { x: -2 },
    tap: { x: 0 },
  },
  pulse: {
    hover: { scale: 1.05 },
    tap: { scale: 0.95 },
  },
  none: {
    hover: {},
    tap: {},
  },
};

export const AnimatedButton = ({
  children,
  variant = "default",
  size = "md",
  animation = "scale",
  className = "",
  onClick,
  disabled,
  "aria-label": ariaLabel,
  "data-test": dataTest,
}: AnimatedButtonProps) => {
  const baseClasses =
    "rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2";
  const buttonClasses = cn(
    baseClasses,
    buttonVariants[variant],
    sizeVariants[size],
    className
  );

  return (
    <motion.button
      className={buttonClasses}
      whileHover={animationVariants[animation].hover}
      whileTap={animationVariants[animation].tap}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 17,
      }}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      data-test={dataTest}
    >
      {children}
    </motion.button>
  );
};
