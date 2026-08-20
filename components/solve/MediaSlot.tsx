"use client";

import { useState, type ReactNode } from "react";

/**
 * Films that actually exist in /public/media. Add the filename here after
 * dropping the MP4 in, and the section upgrades from poster to film.
 * Keeping it explicit avoids 404 media requests in the console.
 */
const AVAILABLE_FILMS: string[] = [];

/**
 * Renders the poster image, and only mounts the <video> once the MP4 is
 * confirmed to exist. Prevents 404 media requests and guarantees the section
 * still shows imagery when the film is missing or fails to decode.
 */
export function MediaSlot({
  src,
  poster,
  alt,
  label,
  className,
  children,
}: {
  src: string;
  poster: string;
  alt: string;
  label: string;
  className?: string;
  children?: ReactNode;
}) {
  const [videoOk, setVideoOk] = useState(() => AVAILABLE_FILMS.includes(src));

  return (
    <div className={className}>
      <img
        src={poster}
        alt={alt}
        loading="lazy"
        width={1200}
        height={1500}
        className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]"
      />
      {videoOk && (
        <video
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={label}
          onError={() => setVideoOk(false)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]"
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
      {children}
    </div>
  );
}
