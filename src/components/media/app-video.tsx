"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

interface AppVideoProps {
  sources: { src: string; type: string }[];
  poster: string;
  label: string;
  width: number;
  height: number;
  /** Silent looping clip that plays on its own (hero). Otherwise a click-to-play player. */
  ambient?: boolean;
  className?: string;
}

/**
 * A real recording of the app. Ambient clips autoplay muted and looped, but
 * stay on their poster frame when the visitor prefers reduced motion.
 */
export function AppVideo({
  sources,
  poster,
  label,
  width,
  height,
  ambient = false,
  className,
}: AppVideoProps) {
  const ref = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    const video = ref.current;
    if (!ambient || !video) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (query.matches) video.pause();
      else void video.play().catch(() => {});
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, [ambient]);

  return (
    <video
      ref={ref}
      width={width}
      height={height}
      poster={poster}
      aria-label={label}
      className={cn("block h-auto w-full", className)}
      playsInline
      {...(ambient
        ? { muted: true, loop: true, preload: "metadata" }
        : { controls: true, preload: "none" })}
    >
      {sources.map((s) => (
        <source key={s.src} src={s.src} type={s.type} />
      ))}
    </video>
  );
}

/** Desktop-window chrome around a screenshot or recording of the app. */
export function AppWindow({
  title = "myRP.build",
  className,
  children,
}: {
  title?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border/70 bg-surface shadow-[0_0_60px_-20px_color-mix(in_oklch,var(--primary)_45%,transparent)]",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border/70 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
        <span className="ml-2 font-mono text-[11px] text-muted-foreground">{title}</span>
      </div>
      {children}
    </div>
  );
}
