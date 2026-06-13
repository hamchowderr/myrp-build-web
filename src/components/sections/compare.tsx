import Image from "next/image";
import { Boxes, BadgeCheck, FileCode2, Wand2, History } from "lucide-react";

// GitHub logo (Simple Icons glyph) — lucide-react dropped brand icons.
function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

// Positive positioning only — what myRP.build does. No claims about other tools.
const capabilities = [
  {
    icon: Boxes,
    title: "ox-native, end to end",
    detail:
      "ox_lib, ox_target, ox_inventory, ox_core, oxmysql — every build uses the modern ox stack the way it's meant to be used.",
  },
  {
    icon: BadgeCheck,
    title: "Made to run the first time",
    detail:
      "Every file is checked for errors before the build is done, so what lands on your server actually works.",
  },
  {
    icon: FileCode2,
    title: "Real resources, not snippets",
    detail:
      "You get a complete, ready-to-run resource — fxmanifest, client, server, config, and SQL — not a wall of code to assemble yourself.",
  },
  {
    icon: Wand2,
    title: "Built-in lore brand generator",
    detail:
      "Name your city, shops, and factions with GTA-style brands that fit the world — free, forever.",
  },
];

export function Compare() {
  return (
    <section className="border-b border-border/60 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* ── ox-only headline ─────────────────────────────────── */}
        <div className="mx-auto mb-12 max-w-2xl text-center reveal">
          <Image
            src="/ox-overextended.png"
            alt="Overextended (ox) logo"
            width={72}
            height={72}
            className="mx-auto mb-5 size-16"
          />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Built for one framework. On purpose.
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            ox-native, not ox-also
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            myRP.build is built only for{" "}
            <span className="text-foreground">ox_overextended</span> — the modern
            framework — and goes all the way in. One framework, done right, so
            what it builds runs the first time.
          </p>
        </div>

        {/* ── capabilities (positive only) ─────────────────────── */}
        <div className="grid gap-5 sm:grid-cols-2">
          {capabilities.map(({ icon: Icon, title, detail }) => (
            <div
              key={title}
              className="reveal flex gap-4 rounded-xl border border-border/70 bg-surface/40 p-6"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {detail}
                </p>
              </div>
            </div>
          ))}

          {/* Featured: version & roll back the whole server + economy */}
          <div className="reveal flex gap-4 rounded-xl border border-primary/40 bg-surface/50 p-6 glow-cyan sm:col-span-2">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <History className="size-5" />
            </span>
            <div>
              <h3 className="text-lg font-semibold">
                Version your whole server — economy and all
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Snapshot your entire server, including the live economy and
                player data — not just the code. Try a risky change, and if it
                doesn&apos;t land, roll the whole world back to where it was. No
                other builder does this.
              </p>
            </div>
          </div>

          {/* Featured: GitHub backup integration */}
          <div className="reveal flex gap-4 rounded-xl border border-primary/40 bg-surface/50 p-6 glow-cyan sm:col-span-2">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <GithubIcon className="size-5" />
            </span>
            <div>
              <h3 className="text-lg font-semibold">
                Back up your whole server to GitHub
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Connect a GitHub repo and myRP.build backs your server&apos;s
                resources up to it — restore it any time, on any machine.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
