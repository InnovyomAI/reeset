"use client";

import { Children, isValidElement, ReactNode } from "react";
import { motion, type Variants } from "framer-motion";

type AnimatedSectionProps = {
  children: ReactNode;
};

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.15,
      ease: "easeOut",
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.15, ease: "easeOut" } },
};

export function AnimatedSection({ children }: AnimatedSectionProps) {
  const items = Children.toArray(children);

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="w-full">
      {items.map((child, index) => {
        const key = isValidElement(child) && child.key !== null ? child.key : index;
        return (
          <motion.div variants={itemVariants} key={key as string | number}>
            {child}
          </motion.div>
        );
      })}
    </motion.div>
  );
}
