"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Shared viewport config: plays once, never reverses on scroll up. */
export const viewportConfig = { once: true, amount: 0.2, margin: "-6% 0px -6% 0px" } as const;

/**
 * Plays the entrance once when the element scrolls into view and then latches
 * to "visible" forever. A safety timer guarantees content becomes visible even
 * if IntersectionObserver never fires (unsupported env, odd layout, SSR edge).
 */
function useRevealed(amount = 0.2) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, amount, margin: "-6% 0px -6% 0px" });
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (typeof IntersectionObserver === "undefined") {
      setFallback(true);
      return;
    }
    const t = window.setTimeout(() => setFallback(true), 6000);
    return () => window.clearTimeout(t);
  }, []);

  return { ref, revealed: inView || fallback };
}

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export const fadeScale: Variants = {
  hidden: { opacity: 0, scale: 1.04, filter: "blur(8px)" },
  visible: { opacity: 1, scale: 1, filter: "blur(0px)" },
};

export function Reveal({
  children,
  delay = 0,
  duration = 0.8,
  variants = fadeUp,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  variants?: Variants;
  className?: string;
  as?: "div" | "span" | "p" | "li" | "section";
}) {
  const Comp = motion[as];
  const { ref, revealed } = useRevealed();
  return (
    <Comp
      ref={ref as never}
      className={className}
      initial="hidden"
      animate={revealed ? "visible" : "hidden"}
      variants={variants}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

/** Word-by-word masked reveal for display headlines. */
export function RevealText({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  duration = 0.75,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
}) {
  const words = text.split(" ");
  const { ref, revealed } = useRevealed();
  return (
    <motion.span
      ref={ref as never}
      className={className}
      initial="hidden"
      animate={revealed ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      style={{ display: "inline-block" }}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom" }}
        >
          <motion.span
            style={{ display: "inline-block", willChange: "transform, opacity" }}
            variants={{
              hidden: { y: "110%", opacity: 0 },
              visible: { y: "0%", opacity: 1 },
            }}
            transition={{ duration, ease: EASE }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Container that staggers its <Reveal>-like children. */
export function StaggerGroup({
  children,
  className,
  stagger = 0.12,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  const { ref, revealed } = useRevealed(0.12);
  return (
    <motion.div
      ref={ref as never}
      className={className}
      initial="hidden"
      animate={revealed ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  variants = fadeUp,
  duration = 0.85,
}: {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  duration?: number;
}) {
  return (
    <motion.div className={className} variants={variants} transition={{ duration, ease: EASE }}>
      {children}
    </motion.div>
  );
}

export { EASE };
