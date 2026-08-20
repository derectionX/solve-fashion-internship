# SOLVÉ — Wear The Change

Single-page fashion landing site built with Next.js (App Router), React, TypeScript, Tailwind CSS v4 and Framer Motion.

## Run locally (VS Code)

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

```
app/          layout.tsx, page.tsx, globals.css
components/   solve/ (sections)  shop/ (cart + product grid)  motion/ (scroll reveals)  ui/
public/       images/ (product & campaign photography)  videos/ (optional MP4 slots)
```

## Notes

- Scroll reveals play once on the way down and never reverse on scroll up.
- Cart is fully frontend-only: add, quantity +/-, remove, count badge, subtotal, drawer.
- Drop `solve-hero.mp4` / `solve-editorial.mp4` into `public/videos/` and list them in
  `AVAILABLE_FILMS` (components/solve/MediaSlot.tsx) to swap the poster for the film.
