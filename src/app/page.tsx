import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Globe2,
  Boxes,
  FileCheck2,
  Monitor,
  Shield,
  Gauge,
  Check,
} from "lucide-react";

import { siteConfig } from "@/lib/site";
import { features } from "@/data/features";
import { oxModules } from "@/data/ox-modules";
import { examples } from "@/data/examples";
import { plans } from "@/data/plans";
import { Button } from "@/components/ui/button";
import { DownloadButton, DiscordLink } from "@/components/download-button";
import { PromptDemo } from "@/components/sections/prompt-demo";
import { cn } from "@/lib/utils";

const FEATURE_ICONS: Record<string, typeof Code2> = {
  "Lua scripting for FiveM": Code2,
  "GTA V's native function library and FiveM's cfx.re extension layer": Globe2,
  "The GTA V world": Globe2,
  "The ox ecosystem": Boxes,
  "FiveM resource structure, fxmanifest.lua format, and cfx.re build standards":
    FileCheck2,
  NUI: Monitor,
  Security: Shield,
  Performance: Gauge,
};

// Real non-negotiables from the app's system prompt — facts, not copy.
const RULES = [
  "ox_overextended only — never ESX/QBCore",
  "server-authoritative state, always validated",
  "every resource ships a correct fxmanifest.lua",
  "written to disk + loaded — you never touch server.cfg",
];

export default function Home() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-border/60 bg-dusk scanlines">
        <div className="absolute inset-0 -z-10 bg-grid opacity-40" />
        <div className="mx-auto flex max-w-5xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32">
          <span
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface/50 px-3.5 py-1.5 font-mono text-xs text-muted-foreground opacity-0 [animation:rise-in_0.7s_ease-out_forwards]"
            style={{ animationDelay: "0ms" }}
          >
            <span className="size-1.5 rounded-full bg-primary glow-cyan" />
            ox-native · Windows · built for the GTA-6 window
          </span>

          <h1
            className="font-display text-balance text-5xl leading-[0.92] opacity-0 [animation:rise-in_0.7s_ease-out_forwards] sm:text-7xl md:text-8xl"
            style={{ animationDelay: "80ms" }}
          >
            Describe it.{" "}
            <span className="text-primary [text-shadow:0_0_40px_color-mix(in_oklch,var(--primary)_55%,transparent)]">
              Ship it.
            </span>
          </h1>

          <p
            className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground opacity-0 [animation:rise-in_0.7s_ease-out_forwards]"
            style={{ animationDelay: "160ms" }}
          >
            {siteConfig.description}
          </p>

          <div
            className="mt-9 flex flex-col items-center gap-3 opacity-0 [animation:rise-in_0.7s_ease-out_forwards] sm:flex-row"
            style={{ animationDelay: "240ms" }}
          >
            <DownloadButton size="lg" />
            <Button variant="outline" size="lg" asChild>
              <Link href="#demo">
                Watch it build <ArrowRight />
              </Link>
            </Button>
          </div>
          <p
            className="mt-3 font-mono text-xs text-muted-foreground opacity-0 [animation:rise-in_0.7s_ease-out_forwards]"
            style={{ animationDelay: "300ms" }}
          >
            {siteConfig.platformNote} · free to start, {plans[0].monthlyGenerations}{" "}
            generations/mo
          </p>

          <div
            className="mt-14 w-full opacity-0 [animation:rise-in_0.8s_ease-out_forwards]"
            style={{ animationDelay: "420ms" }}
          >
            <PromptDemo examples={examples} />
          </div>
        </div>
      </section>

      {/* ── Features: editorial-tech, sticky intro + hairline list ─ */}
      <section
        id="features"
        className="border-b border-border/60 py-20 sm:py-28"
      >
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="font-display text-4xl leading-none sm:text-5xl">
              A senior ox dev,
              <br />
              <span className="text-primary">on every prompt</span>
            </h2>
            <p className="mt-5 max-w-md text-muted-foreground">
              myRP.build doesn&apos;t paste generic Lua. It builds the way a
              veteran Overextended developer does — and these rules are never
              negotiable:
            </p>
            <ul className="mt-6 space-y-2.5">
              {RULES.map((r) => (
                <li
                  key={r}
                  className="flex items-start gap-2.5 font-mono text-xs text-foreground/80"
                >
                  <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          <ul className="divide-y divide-border/60">
            {features.map((feature) => {
              const Icon = FEATURE_ICONS[feature.title] ?? Code2;
              return (
                <li
                  key={feature.title}
                  className="group flex gap-4 py-5 first:pt-0"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-surface text-primary transition-colors group-hover:border-primary/50">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-medium leading-snug">{feature.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {feature.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── ox stack strip ───────────────────────────────────── */}
      <section className="border-b border-border/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col items-baseline justify-between gap-2 sm:flex-row">
            <h2 className="font-display text-3xl sm:text-4xl">
              The whole ox stack
            </h2>
            <p className="font-mono text-xs text-muted-foreground">
              no ESX · no QBCore · Overextended only
            </p>
          </div>
          <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-border/70 sm:grid-cols-3 lg:grid-cols-5">
            {oxModules.map((mod, i) => (
              <div
                key={mod.id}
                className={cn(
                  "border-border/70 p-5 transition-colors hover:bg-surface",
                  i !== oxModules.length - 1 && "border-b sm:border-r",
                  "[&:nth-child(2n)]:border-r-0 sm:[&:nth-child(2n)]:border-r"
                )}
              >
                <p className="font-mono text-sm font-semibold text-primary">
                  {mod.id}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {mod.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing teaser ───────────────────────────────────── */}
      <section className="border-b border-border/60 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="font-display text-4xl sm:text-5xl">
              Start free. Scale when you ship.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              You subscribe inside the app — the site just shows the tiers. Same
              builder on every plan; the cap is the only difference.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={cn(
                  "relative rounded-xl border p-6",
                  plan.featured
                    ? "border-primary/60 bg-surface glow-cyan"
                    : "border-border/70 bg-surface/40"
                )}
              >
                {plan.featured && (
                  <span className="absolute -top-2.5 left-6 rounded-full bg-primary px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
                    Popular
                  </span>
                )}
                <h3 className="font-mono text-sm uppercase tracking-wide text-muted-foreground">
                  {plan.name}
                </h3>
                <p className="mt-2 font-display text-3xl">{plan.price}</p>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Check className="size-4 text-primary" />
                  {plan.gensLabel}/mo
                </p>
              </div>
            ))}
          </div>
          <div className="mt-9 text-center">
            <Button variant="outline" asChild>
              <Link href="/pricing">
                Compare plans <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-dusk py-28 scanlines">
        <div className="absolute inset-0 -z-10 bg-grid opacity-30" />
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-5xl leading-[0.95] sm:text-6xl">
            Build your server
            <br />
            <span className="text-primary [text-shadow:0_0_40px_color-mix(in_oklch,var(--primary)_55%,transparent)]">
              before the rush
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-muted-foreground">
            The GTA-6 RP window is coming. Get the tool, build your audience, be
            ready.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <DownloadButton size="lg" />
            <Button variant="ghost" size="lg" asChild>
              <DiscordLink>Join the Discord</DiscordLink>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
