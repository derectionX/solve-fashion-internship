"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, RevealText, EASE } from "@/components/motion/Reveal";
const form = "/images/solve-form.jpg";
const shift = "/images/solve-shift.jpg";
const motionLook = "/images/solve-motion.jpg";

const modes = [
  {
    id: "DAY",
    img: form,
    alt: "Cream daywear look",
    title: "Open Light",
    copy: "Cream on cream. Relaxed structure built for movement between class, studio and street.",
    accent: "text-secondary",
    pieces: ["Unlined blazer", "Wide pleat trouser", "Cotton shell"],
  },
  {
    id: "NIGHT",
    img: shift,
    alt: "Dusty rose satin look",
    title: "Soft Signal",
    copy: "Dusty rose satin with an asymmetric wrap — quiet volume that reads loud in low light.",
    accent: "text-secondary",
    pieces: ["Wrap satin top", "Bias trouser", "Silver cuff"],
  },
  {
    id: "AFTER DARK",
    img: motionLook,
    alt: "Cherry technical look",
    title: "Full Contact",
    copy: "Cherry technical shell, silver hardware, cargo volume. Engineered for the last train home.",
    accent: "text-secondary",
    pieces: ["Technical shell", "Cargo trouser", "Lug sole boot"],
  },
];

export function ChooseYourForm() {
  const [active, setActive] = useState(0);
  const mode = modes[active]!;

  return (
    <section id="experience" className="band-dark">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <h2 className="display text-[clamp(2.4rem,8vw,6rem)]">
          <RevealText text="Choose your form" stagger={0.05} />
        </h2>

        <Reveal delay={0.25}>
          <div
            role="tablist"
            aria-label="Style modes"
            className="mt-10 flex flex-wrap gap-2 border-y border-border py-3"
          >
            {modes.map((m, i) => (
              <button
                key={m.id}
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className="relative px-5 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.24em] transition-colors duration-300"
              >
                {i === active && (
                  <motion.span
                    layoutId="form-pill"
                    className="absolute inset-0 bg-secondary"
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                )}
                <span
                  className={
                    i === active
                      ? "relative text-secondary-foreground"
                      : "relative text-muted-foreground hover:text-foreground"
                  }
                >
                  {m.id}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
          <Reveal delay={0.3}>
            <div className="relative aspect-[4/5] overflow-hidden bg-card">
              <AnimatePresence mode="sync">
                <motion.img
                  key={mode.id}
                  src={mode.img}
                  alt={mode.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: EASE }}
                />
              </AnimatePresence>
            </div>
          </Reveal>

          <div className="relative min-h-[19rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode.id}
                initial={{ opacity: 0, x: 24, filter: "blur(6px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -18, filter: "blur(6px)" }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <span className={`eyebrow ${mode.accent}`}>{mode.id}</span>
                <h3 className="display mt-4 text-4xl md:text-6xl">{mode.title}</h3>
                <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">{mode.copy}</p>
                <ul className="mt-8 space-y-3 border-t border-border pt-6">
                  {mode.pieces.map((p, i) => (
                    <motion.li
                      key={p}
                      className="flex items-center gap-4 text-sm"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.12 + i * 0.08, ease: EASE }}
                    >
                      <span className="h-px w-6 bg-secondary" />
                      {p}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
