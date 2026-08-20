"use client";

import { Reveal, RevealText } from "@/components/motion/Reveal";
import { SolveButton } from "@/components/ui/SolveButton";

export function FinalCta() {
  return (
    <section className="band-cherry">
      <div className="mx-auto max-w-7xl px-5 py-28 text-center md:px-8 md:py-40">
        <Reveal duration={0.6}>
          <span className="eyebrow text-cream/70">Enter the label</span>
        </Reveal>

        <h2 className="display mt-8 text-[clamp(2.8rem,11vw,8.5rem)]">
          <RevealText text="Your style." stagger={0.06} duration={0.8} />
          <br />
          <RevealText text="Your rules." stagger={0.06} duration={0.8} delay={0.15} />
        </h2>

        <Reveal delay={0.6} className="mt-12 flex justify-center">
          <SolveButton href="#collection" variant="outline">
            Enter SOLVÉ
          </SolveButton>
        </Reveal>
      </div>
    </section>
  );
}
