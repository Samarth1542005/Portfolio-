"use client";
import { LazyMotion, domAnimation, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
export default function Reveal({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <LazyMotion features={domAnimation}>
      <m.div
        className={className}
        initial={false}
        whileInView={reduce ? {} : { y: [15, 0], opacity: [0.72, 1] }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}
