"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Reveal, RevealText, EASE, viewportConfig } from "@/components/motion/Reveal";
import { SolveButton } from "@/components/ui/SolveButton";
import { MediaSlot } from "@/components/solve/MediaSlot";
const heroPoster = "/images/solve-hero.jpg";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div>
          <Reveal duration={0.6}>
            <span className="eyebrow text-primary">SS/26 — Volume 01</span>
          </Reveal>

          <h1 className="display mt-6 text-[clamp(3rem,12vw,9rem)] text-foreground">
            <RevealText text="Wear the" stagger={0.05} duration={0.7} />
            <br />
            <span className="text-primary">
              <RevealText text="change." stagger={0.05} duration={0.7} delay={0.15} />
            </span>
          </h1>

          <Reveal delay={0.4} className="mt-8 max-w-md">
            <p className="text-base leading-relaxed text-muted-foreground">
              Contemporary fashion designed for a generation that refuses to stand still.
            </p>
          </Reveal>

          <Reveal delay={0.55} className="mt-10 flex flex-wrap gap-3">
            <SolveButton href="#collection" variant="solid">
              Explore Collection
            </SolveButton>
            <SolveButton href="#story" variant="outline">
              Discover SOLVÉ
            </SolveButton>
          </Reveal>
        </div>

        {/* Cinematic media slot — drop a local MP4 at /public/media/solve-hero.mp4 to activate. */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={viewportConfig}
          transition={{ duration: 1.1, ease: EASE }}
          className="group relative aspect-[4/5] w-full overflow-hidden bg-card sm:aspect-[16/11] lg:aspect-[4/5]"
        >
          <MediaSlot
            src="/videos/solve-hero.mp4"
            poster={heroPoster}
            alt="SOLVÉ SS/26 campaign still"
            label="SOLVÉ campaign film"
            className="absolute inset-0"
          />

          <div className="pointer-events-none absolute inset-0 flex items-end justify-between p-5">
            <span className="eyebrow bg-espresso/70 px-3 py-2 text-cream backdrop-blur-sm">
              Campaign Film
            </span>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cream/60 bg-espresso/40 text-cream backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
              <Play className="h-4 w-4 translate-x-[1px]" strokeWidth={1.5} />
            </span>
          </div>
        </motion.div>
      </div>

      <Reveal delay={0.7} className="mx-auto mt-14 max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-2 gap-6 border-t border-border pt-6 text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground sm:grid-cols-4">
          <span>Movement</span>
          <span>Identity</span>
          <span>Expression</span>
          <span className="text-primary">Scroll ↓</span>
        </div>
      </Reveal>
    </section>
  );
}
