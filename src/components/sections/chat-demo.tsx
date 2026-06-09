"use client";

import * as React from "react";
import {
  Bot,
  User,
  Wrench,
  CheckCircle2,
  ChevronDown,
  CornerDownLeft,
  Undo2,
  Droplets,
  Warehouse,
  Briefcase,
  Skull,
  Pill,
  PersonStanding,
  Car,
  Landmark,
  Lock,
  Fuel,
  Store,
  type LucideIcon,
} from "lucide-react";

import type { Example } from "@/data/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Per-example accent colors for the switcher chips (literal class strings so
// Tailwind keeps them). Order matches the examples list.
const CHIP_COLORS = [
  { base: "border-cyan-500/30 text-cyan-300/80", active: "border-cyan-400/70 bg-cyan-500/15 text-cyan-200" },
  { base: "border-violet-500/30 text-violet-300/80", active: "border-violet-400/70 bg-violet-500/15 text-violet-200" },
  { base: "border-amber-500/30 text-amber-300/80", active: "border-amber-400/70 bg-amber-500/15 text-amber-200" },
  { base: "border-rose-500/30 text-rose-300/80", active: "border-rose-400/70 bg-rose-500/15 text-rose-200" },
  { base: "border-emerald-500/30 text-emerald-300/80", active: "border-emerald-400/70 bg-emerald-500/15 text-emerald-200" },
  { base: "border-sky-500/30 text-sky-300/80", active: "border-sky-400/70 bg-sky-500/15 text-sky-200" },
  { base: "border-orange-500/30 text-orange-300/80", active: "border-orange-400/70 bg-orange-500/15 text-orange-200" },
  { base: "border-fuchsia-500/30 text-fuchsia-300/80", active: "border-fuchsia-400/70 bg-fuchsia-500/15 text-fuchsia-200" },
] as const;

// Per-example icon for the switcher chips, keyed by slug. Each icon inherits
// its chip's accent text color (from CHIP_COLORS), so it stays in sync with the
// active/inactive states automatically.
const EXAMPLE_ICONS: Record<string, LucideIcon> = {
  carwash: Droplets,
  garage: Warehouse,
  job: Briefcase,
  gang: Skull,
  "drug-stash": Pill,
  "npc-pack": PersonStanding,
  "vehicle-spawner": Car,
  "ox-banking": Landmark,
  "ox-doorlock": Lock,
  "ox-fuel": Fuel,
  business: Store,
};

// The real ox resource layout the app writes (matches the app's <file_layout>).
function fileList(slug: string): string[] {
  const t = ["fxmanifest.lua", "shared/config.lua", "server/main.lua", "client/main.lua"];
  if (["garage", "ox-banking", "business", "gang", "job"].includes(slug)) {
    t.splice(1, 0, "sql/install.sql");
  }
  return t;
}

function useReducedMotion() {
  return React.useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia("(prefers-reduced-motion: reduce)");
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

// Rockstar-style star, lifted from the app's StudioLogo.
function StudioStar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 4L38.9 22.5H58.4L42.7 34.5L49.6 53L32 41L14.4 53L21.3 34.5L5.6 22.5H25.1L32 4Z"
        className="fill-foreground/90"
      />
      <path
        d="M32 14L36.4 25.5H48.6L38.9 33L43.4 44.5L32 37L20.6 44.5L25.1 33L15.4 25.5H27.6L32 14Z"
        className="fill-background"
      />
    </svg>
  );
}

function ThinkingDots() {
  return (
    <span className="flex items-center gap-1 py-1">
      <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:0ms]" />
      <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:150ms]" />
      <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:300ms]" />
    </span>
  );
}

// A completed tool row — the app's signature "Cursor-style" agent UI.
function ToolRow({ file }: { file: string }) {
  return (
    <div className="w-full rounded-md border border-border/70">
      <div className="flex w-full items-center justify-between gap-4 p-2">
        <div className="flex min-w-0 items-center gap-2">
          <Wrench className="size-4 shrink-0 text-muted-foreground" />
          <span className="truncate text-sm font-medium">Writing {file}</span>
          <Badge variant="secondary" className="gap-1.5 rounded-full text-xs">
            <CheckCircle2 className="size-3.5 text-emerald-500" />
            Completed
          </Badge>
        </div>
        <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
      </div>
    </div>
  );
}

export function ChatDemo({ examples }: { examples: Example[] }) {
  const [active, setActive] = React.useState(0);
  const [typed, setTyped] = React.useState("");
  const [thinking, setThinking] = React.useState(false);
  const [replied, setReplied] = React.useState(false);
  const [filesShown, setFilesShown] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const [paused, setPaused] = React.useState(false);
  const reduced = useReducedMotion();

  const current = examples[active];
  const files = fileList(current.slug);
  const title = current.title.toLowerCase();

  // Reduced motion renders the finished conversation (derived, no setState in effect).
  const shownTyped = reduced ? current.prompt : typed;
  const showThinking = reduced ? false : thinking;
  const showReplied = reduced ? true : replied;
  const shownFiles = reduced ? files.length : filesShown;
  const showDone = reduced ? true : done;

  React.useEffect(() => {
    if (reduced) return;
    let cancelled = false;
    (async () => {
      setTyped("");
      setThinking(false);
      setReplied(false);
      setFilesShown(0);
      setDone(false);
      for (let i = 1; i <= current.prompt.length; i++) {
        if (cancelled) return;
        setTyped(current.prompt.slice(0, i));
        await sleep(24);
      }
      await sleep(350);
      if (cancelled) return;
      setThinking(true);
      await sleep(850);
      if (cancelled) return;
      setThinking(false);
      setReplied(true);
      await sleep(400);
      for (let f = 1; f <= files.length; f++) {
        if (cancelled) return;
        setFilesShown(f);
        await sleep(260);
      }
      if (cancelled) return;
      setDone(true);
      await sleep(3000);
      if (!cancelled && !paused) setActive((a) => (a + 1) % examples.length);
    })();
    return () => {
      cancelled = true;
    };
  }, [active, paused, reduced, current.prompt, files.length, examples.length]);

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="overflow-hidden rounded-2xl border border-border/80 bg-card/95 text-left shadow-2xl glow-cyan backdrop-blur">
        {/* app header */}
        <div className="flex items-center gap-2.5 border-b border-border/70 bg-surface/60 px-4 py-2.5">
          <StudioStar className="size-5" />
          <span className="text-sm font-semibold">myRP.build</span>
          <span className="ml-auto rounded-md border border-border/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
            your server
          </span>
        </div>

        {/* conversation — min-height reserves space for the tallest example so
            it never reflows the page (messages animating, 4 vs 5 files) and
            never needs a scrollbar */}
        <div className="flex min-h-[384px] flex-col gap-3 p-4 sm:p-5">
          {/* user message (right, bubble) */}
          <div className="flex flex-row-reverse items-start gap-2.5">
            <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
              <User className="size-4" />
            </div>
            <div className="max-w-[85%] rounded-lg bg-secondary px-4 py-2.5 text-sm text-foreground">
              {shownTyped}
              {!reduced && shownTyped.length < current.prompt.length && (
                <span className="ml-0.5 inline-block w-[0.5ch] animate-[caret-blink_1s_step-end_infinite] text-primary">
                  ▋
                </span>
              )}
            </div>
          </div>

          {/* assistant (left, plain text + tool rows) */}
          {(showThinking || showReplied) && (
            <div className="flex items-start gap-2.5">
              <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                <Bot className="size-4" />
              </div>
              <div className="min-w-0 flex-1 space-y-2.5 text-sm">
                {showThinking && <ThinkingDots />}
                {showReplied && (
                  <>
                    <p className="text-foreground">
                      On it. Building your {title} and writing it to your server.
                    </p>
                    {shownFiles > 0 && (
                      <div className="space-y-1.5">
                        {files.slice(0, shownFiles).map((f) => (
                          <ToolRow key={f} file={f} />
                        ))}
                      </div>
                    )}
                    {showDone && (
                      <div className="flex items-center gap-2 pt-0.5 text-xs text-muted-foreground">
                        <Undo2 className="size-3.5" />
                        <span>
                          Checkpoint saved.{" "}
                          <span className="text-foreground">{current.title}</span> is
                          live on your server.
                        </span>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* input bar (matches the app's prompt input) */}
        <div className="border-t border-border/70 p-3">
          <div className="rounded-xl border border-border/70 bg-background/50 px-3.5 py-3">
            <p className="text-sm text-muted-foreground">
              Describe what you want to build...
            </p>
            <div className="mt-3 flex items-center justify-between">
              <span className="rounded-md border border-border/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                @ your server
              </span>
              <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <CornerDownLeft className="size-4" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* example switcher — each example gets its own accent color */}
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {examples.slice(0, 8).map((ex, i) => {
          const c = CHIP_COLORS[i % CHIP_COLORS.length];
          const Icon = EXAMPLE_ICONS[ex.slug];
          return (
            <button
              key={ex.slug}
              type="button"
              onClick={() => {
                setPaused(true);
                setActive(i);
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                i === active ? c.active : cn(c.base, "hover:bg-surface/40")
              )}
            >
              {Icon && <Icon className="size-3.5 shrink-0" aria-hidden="true" />}
              {ex.title}
            </button>
          );
        })}
      </div>
    </div>
  );
}
