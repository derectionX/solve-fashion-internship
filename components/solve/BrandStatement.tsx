"use client";

import { Reveal, RevealText } from "@/components/motion/Reveal";

export function BrandStatement() {
  return (
    <section id="story" className="band-dark">
      <div className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-44">
        <Reveal duration={0.6}>
          <span className="eyebrow text-secondary">The Statement</span>
        </Reveal>

        <h2 className="display mt-10 max-w-5xl text-[clamp(2.6rem,10vw,8rem)]">
          <RevealText text="Fashion isn't" stagger={0.05} />
          <br />
          <span className="text-secondary">
            <RevealText text="static." stagger={0.05} delay={0.12} />
          </span>
        </h2>

        <div className="mt-16 grid gap-10 border-t border-border pt-10 md:grid-cols-[1.2fr_0.8fr]">
          <Reveal delay={0.3}>
            <p className="max-w-2xl text-lg leading-relaxed md:text-2xl">
              SOLVÉ explores movement, identity and modern expression through silhouettes designed
              for the way the next generation lives.
            </p>
          </Reveal>
          <Reveal delay={0.45}>
            <dl className="grid grid-cols-2 gap-8">
              <div>
                <dt className="eyebrow text-muted-foreground">Founded</dt>
                <dd className="display mt-2 text-3xl">2026</dd>
              </div>
              <div>
                <dt className="eyebrow text-muted-foreground">Pieces</dt>
                <dd className="display mt-2 text-3xl">24</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
