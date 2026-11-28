import Image from "next/image";

import { appShots, generationVideo } from "@/lib/app-media";
import { AppVideo, AppWindow } from "@/components/media/app-video";

export function RealApp() {
  return (
    <section id="see-it" className="border-b border-border/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl reveal">
          <h2 className="font-display text-4xl sm:text-5xl">
            Watch a real build.{" "}
            <span className="text-primary [text-shadow:0_0_36px_color-mix(in_oklch,var(--primary)_55%,transparent)]">
              No mockups.
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            One request: a fuel station shop where players buy a jerry can.
            myRP.build plans it, writes the server and client code, checks it,
            runs a security pass, and drops the finished resource into the
            server. The waiting is sped up; nothing else is.
          </p>
        </div>

        <AppWindow className="reveal">
          <AppVideo {...generationVideo} />
        </AppWindow>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {appShots.map((shot) => (
            <figure key={shot.src} className="reveal">
              <a
                href={shot.src}
                target="_blank"
                rel="noopener"
                aria-label={`Open full-size screenshot: ${shot.alt}`}
                className="block rounded-xl transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-primary"
              >
                <AppWindow>
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top"
                    />
                  </div>
                </AppWindow>
              </a>
              <figcaption className="mt-3">
                <span className="inline-block rounded-full border border-primary/40 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-primary">
                  {shot.tag}
                </span>
                <p className="mt-2 text-pretty text-sm text-muted-foreground">
                  {shot.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
