"use client";

import { Reveal, RevealText, fadeScale } from "@/components/motion/Reveal";
import { MediaSlot } from "@/components/solve/MediaSlot";
const editorialPoster = "/images/solve-editorial.jpg";

export function EditorialCampaign() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <h2 className="display max-w-4xl text-[clamp(2.6rem,9vw,7rem)] text-foreground">
        <RevealText text="Move" stagger={0.06} />{" "}
        <span className="text-primary">
          <RevealText text="different." stagger={0.06} delay={0.1} />
        </span>
      </h2>

      {/* Campaign media slot — drop a local MP4 at /public/media/solve-editorial.mp4. */}
      <Reveal variants={fadeScale} duration={1.1} delay={0.15} className="mt-12">
        <div className="group relative aspect-[4/5] w-full overflow-hidden bg-card sm:aspect-[16/9]">
          <MediaSlot
            src="/videos/solve-editorial.mp4"
            poster={editorialPoster}
            alt="SOLVÉ editorial campaign still"
            label="SOLVÉ editorial film"
            className="absolute inset-0"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 bg-gradient-to-t from-espresso/70 to-transparent p-6">
            <span className="eyebrow text-cream">Campaign 01 — Movement Study</span>
            <span className="eyebrow text-cream/70">Shot in motion</span>
          </div>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-6 border-t border-border pt-6 sm:grid-cols-[minmax(0,1fr)_auto]">
        <Reveal delay={0.25}>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
            Shot in a single take. No poses, only movement — the collection is designed to be seen
            walking away.
          </p>
        </Reveal>
        <Reveal delay={0.35}>
          <span className="eyebrow text-primary">SOLVÉ / Volume 01</span>
        </Reveal>
      </div>
    </section>
  );
}
