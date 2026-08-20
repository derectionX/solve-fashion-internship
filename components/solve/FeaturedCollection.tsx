"use client";

import { Reveal, RevealText, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { SolveButton } from "@/components/ui/SolveButton";
const form = "/images/solve-form.jpg";
const shift = "/images/solve-shift.jpg";
const motionLook = "/images/solve-motion.jpg";

const looks = [
  {
    id: "01",
    img: form,
    name: "FORM 01",
    desc: "Sculpted cream tailoring with an unlined shoulder — structure that still breathes.",
    alt: "Model in cream sculptural tailoring",
  },
  {
    id: "02",
    img: shift,
    name: "SHIFT 02",
    desc: "Dusty rose satin, cut on an asymmetric wrap that shifts with every step.",
    alt: "Model in dusty rose satin wrap outfit",
  },
  {
    id: "03",
    img: motionLook,
    name: "MOTION 03",
    desc: "Cherry technical shell and wide cargo, finished with silver hardware.",
    alt: "Model in deep cherry technical jacket and cargo trousers",
  },
];

export function FeaturedCollection() {
  return (
    <section id="collection" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid gap-4 border-b border-border pb-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <h2 className="display text-[clamp(2.4rem,8vw,6rem)] text-foreground">
          <RevealText text="The New Form" stagger={0.05} />
        </h2>
        <Reveal delay={0.25}>
          <span className="eyebrow text-muted-foreground">Three of twenty-four</span>
        </Reveal>
      </div>

      <StaggerGroup className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3" stagger={0.14}>
        {looks.map((look) => (
          <StaggerItem key={look.id} className="group flex flex-col">
            <div className="relative overflow-hidden bg-card">
              <img
                src={look.img}
                alt={look.alt}
                loading="lazy"
                width={900}
                height={1200}
                className="aspect-[3/4] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
              />
              <span className="absolute left-4 top-4 bg-background/85 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.24em] text-primary backdrop-blur-sm">
                {look.id}
              </span>
            </div>

            <h3 className="display mt-5 text-2xl text-foreground">{look.name}</h3>
            <p className="mt-3 grow text-sm leading-relaxed text-muted-foreground">{look.desc}</p>
            <div className="mt-6">
              <SolveButton href="#experience" variant="light" size="sm">
                Explore
              </SolveButton>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
