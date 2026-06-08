"use client";

import * as React from "react";
import { ArrowRight, FileCode2 } from "lucide-react";

import type { Example } from "@/data/types";
import { cn } from "@/lib/utils";

// A representative generated file tree per example — illustrative of the app's
// canonical ox resource layout (fxmanifest + client/server/shared), not invented
// product claims. Mirrors the <file_layout> contract in the app's system prompt.
function fileTree(slug: string): string[] {
  const base = [
    `${slug}/fxmanifest.lua`,
    `${slug}/shared/config.lua`,
    `${slug}/server/main.lua`,
    `${slug}/client/main.lua`,
  ];
  if (["garage", "ox-banking", "business", "gang", "job"].includes(slug)) {
    base.splice(1, 0, `${slug}/sql/install.sql`);
  }
  return base;
}

export function PromptDemo({ examples }: { examples: Example[] }) {
  const [active, setActive] = React.useState(0);
  const current = examples[active];

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="overflow-hidden rounded-xl border bg-card shadow-lg">
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b bg-muted/40 px-4 py-3">
          <span className="size-3 rounded-full bg-destructive/60" />
          <span className="size-3 rounded-full bg-chart-3/60" />
          <span className="size-3 rounded-full bg-chart-2/60" />
          <span className="ml-2 font-mono text-xs text-muted-foreground">
            myRP.build
          </span>
        </div>

        <div className="grid gap-0 sm:grid-cols-2">
          {/* prompt side */}
          <div className="border-b p-5 sm:border-b-0 sm:border-r">
            <p className="mb-2 font-mono text-xs uppercase tracking-wide text-muted-foreground">
              You type
            </p>
            <p className="text-sm leading-relaxed text-foreground">
              &ldquo;{current.prompt}&rdquo;
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              {current.description}
            </p>
          </div>

          {/* output side */}
          <div className="bg-muted/20 p-5">
            <p className="mb-2 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-primary">
              <ArrowRight className="size-3" /> Written to your server
            </p>
            <ul className="space-y-1.5 font-mono text-xs">
              {fileTree(current.slug).map((f) => (
                <li key={f} className="flex items-center gap-2 text-muted-foreground">
                  <FileCode2 className="size-3.5 shrink-0 text-primary/70" />
                  <span className="truncate">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* example switcher */}
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {examples.slice(0, 8).map((ex, i) => (
          <button
            key={ex.slug}
            type="button"
            onClick={() => setActive(i)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              i === active
                ? "border-primary bg-primary/10 text-primary"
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
