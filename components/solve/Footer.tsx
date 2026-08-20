"use client";

import { Instagram } from "lucide-react";

const links = [
  { label: "Collection", href: "#collection" },
  { label: "Story", href: "#story" },
  { label: "Experience", href: "#experience" },
];

export function Footer() {
  return (
    <footer className="band-dark">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-[auto_1fr_auto] md:items-center md:px-8">
        <a href="#top" className="display text-2xl tracking-[0.12em] text-secondary">
          SOLVÉ
        </a>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-6 md:justify-center">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rule-hover text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground transition-colors hover:text-secondary md:justify-self-end"
        >
          <Instagram className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          Instagram
        </a>
      </div>

      <div className="mx-auto max-w-7xl border-t border-border px-5 py-6 md:px-8">
        <p className="text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground">
          © {new Date().getFullYear()} SOLVÉ — Wear the change.
        </p>
      </div>
    </footer>
  );
}
