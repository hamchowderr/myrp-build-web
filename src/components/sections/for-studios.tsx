import Link from "next/link";
import { ArrowRight, UserPlus, CreditCard, Server, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DownloadButton } from "@/components/download-button";

const points = [
  {
    icon: UserPlus,
    title: "Your whole team, one workspace",
    detail:
      "Spin up a team workspace and invite your developers by email. Owners manage the account; developers just build. Everyone works in the same place.",
  },
  {
    icon: CreditCard,
    title: "One plan, one shared pool",
    detail:
      "The team shares a single subscription and a single monthly build pool. The owner handles billing — no juggling separate accounts for every developer.",
  },
  {
    icon: Server,
    title: "Every client server in one place",
    detail:
      "Switch between your clients' servers without re-setting anything. myRP.build reads whichever server you're on, so its output always fits that build.",
  },
  {
    icon: ShieldCheck,
    title: "Consistent quality across the team",
    detail:
      "Every developer's output comes out to the same ox-native standard — built right, runs the first time. Deliver more client work without dropping the bar.",
  },
];

export function ForStudios() {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-dusk py-20 scanlines sm:py-28">
      <div className="absolute inset-0 -z-10 bg-grid opacity-20" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl reveal">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            For studios &amp; teams
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            Build servers{" "}
            <span className="text-primary [text-shadow:0_0_36px_color-mix(in_oklch,var(--primary)_55%,transparent)]">
              for a living
            </span>
            ?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Most of this industry is studios, agencies, and freelancers building
            servers for clients — not one person tinkering on a hobby. myRP.build
            is built for that too: bring your team into one workspace, share a
            plan, and ship more client work to a consistent standard.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {points.map(({ icon: Icon, title, detail }) => (
            <div
              key={title}
              className="reveal rounded-xl border border-border/70 bg-surface/50 p-6 backdrop-blur-sm"
            >
              <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <DownloadButton size="lg" />
          <Button variant="outline" size="lg" asChild>
            <Link href="/pricing">
              See team pricing <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
