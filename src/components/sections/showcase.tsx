import Image from "next/image";

import { showcase } from "@/lib/images";
import { TiltCard } from "@/components/motion/tilt-card";

export function Showcase() {
  return (
    <section className="border-b border-border/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-display text-4xl sm:text-5xl">
            Your city.{" "}
            <span className="text-primary [text-shadow:0_0_36px_color-mix(in_oklch,var(--primary)_55%,transparent)]">
              Your rules.
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Shops, jobs, cars, gangs, anything you imagine for your roleplay
            world. Just say it, and it shows up in your game.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {showcase.map((shot) => (
            <div key={shot.src} className="reveal-wipe">
              <TiltCard className="group h-full">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border/70">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* legibility scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                  {/* neon glare on hover */}
                  <div className="tilt-glare pointer-events-none absolute inset-0" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="inline-block rounded-full border border-primary/40 bg-background/60 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-primary backdrop-blur">
                      {shot.tag}
                    </span>
                    <p className="mt-2 text-pretty text-lg font-medium text-foreground">
                      {shot.caption}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
