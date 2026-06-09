"use client";

import * as React from "react";
import { Check, FileCode2 } from "lucide-react";

import type { Example } from "@/data/types";
import { cn } from "@/lib/utils";

// Illustrative of the app's canonical ox resource layout (fxmanifest +
// client/server/shared + sql when stateful). Mirrors the <file_layout> contract
// in the app's system prompt — not invented product claims.
function fileTree(slug: string): string[] {
  const tree = [
    `${slug}/fxmanifest.lua`,
    `${slug}/shared/config.lua`,
    `${slug}/server/main.lua`,
    `${slug}/client/main.lua`,
  ];
  if (["garage", "ox-banking", "business", "gang", "job"].includes(slug)) {
    tree.splice(1, 0, `${slug}/sql/install.sql`);
  }
  return tree;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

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

export function PromptDemo({ examples }: { examples: Example[] }) {
  const [active, setActive] = React.useState(0);
  const [typed, setTyped] = React.useState("");
  const [filesShown, setFilesShown] = React.useState(0);
  const [manual, setManual] = React.useState(false);
  const reduced = useReducedMotion();

  const current = examples[active];
  const files = fileTree(current.slug);

  // Reduced motion or manual selection: render the finished state (derived, so
  // we never setState synchronously inside the effect).
  const still = reduced || manual;
  const shownPrompt = still ? current.prompt : typed;
  const shownCount = still ? files.length : filesShown;

  React.useEffect(() => {
    if (still) return;
    let cancelled = false;
    (async () => {
      setTyped("");
      setFilesShown(0);
      for (let i = 1; i <= current.prompt.length; i++) {
        if (cancelled) return;
        setTyped(current.prompt.slice(0, i));
        await sleep(26);
      }
      await sleep(450);
      for (let f = 1; f <= files.length; f++) {
        if (cancelled) return;
        setFilesShown(f);
        await sleep(210);
      }
      await sleep(2400);
      if (!cancelled) setActive((a) => (a + 1) % examples.length);
    })();
    return () => {
      cancelled = true;
    };
  }, [active, still, current.prompt, examples.length, files.length]);

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="relative overflow-hidden rounded-xl border border-border/80 bg-[oklch(0.13_0.015_264)] shadow-2xl glow-cyan scanlines">
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-border/70 bg-surface/60 px-4 py-3">
          <span className="size-3 rounded-full bg-neon-magenta/70" />
          <span className="size-3 rounded-full bg-neon-sunset/70" />
          <span className="size-3 rounded-full bg-primary/70" />
          <span className="ml-2 font-mono text-xs text-muted-foreground">
            myrp.build — session
          </span>
          <span className="ml-auto font-mono text-[10px] uppercase tracking-widest text-primary/80">
            ● live
          </span>
        </div>

        <div className="space-y-4 p-5 font-mono text-sm sm:p-6">
          {/* prompt line */}
          <div className="flex gap-2">
            <span className="shrink-0 text-primary">$</span>
            <p className="text-foreground">
              {shownPrompt}
              <span className="ml-0.5 inline-block w-[0.5ch] animate-[caret-blink_1s_step-end_infinite] text-primary">
                ▋
              </span>
            </p>
          </div>

          {/* output */}
          <div className="min-h-[148px] space-y-1.5 border-l border-border/50 pl-4">
            <p className="text-xs text-muted-foreground">
              writing {files.length} files to{" "}
              <span className="text-neon-sunset">resources/[local]/</span>
            </p>
            {files.map((f, i) => (
              <div
                key={f}
                className={cn(
                  "flex items-center gap-2 transition-all duration-300",
                  i < shownCount
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-1 opacity-0"
                )}
              >
                <Check className="size-3.5 shrink-0 text-primary" />
                <FileCode2 className="size-3.5 shrink-0 text-muted-foreground" />
                <span className="truncate text-foreground/90">{f}</span>
              </div>
            ))}
            {shownCount >= files.length && (
              <p className="pt-1 text-xs text-primary">
                ✓ {current.title} loaded on your server
              </p>
            )}
          </div>
        </div>
      </div>

      {/* example switcher */}
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {examples.slice(0, 8).map((ex, i) => (
          <button
            key={ex.slug}
            type="button"
            onClick={() => {
              setManual(true);
              setActive(i);
            }}
            className={cn(
              "rounded-full border px-3 py-1 font-mono text-xs transition-colors",
              i === active
                ? "border-primary/70 bg-primary/10 text-primary"
                : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
            )}
          >
            {ex.title}
          </button>
        ))}
      </div>
    </div>
  );
}
