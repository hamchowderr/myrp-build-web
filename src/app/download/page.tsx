import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, FolderTree, MessageSquare, Rocket } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DiscordLink } from "@/components/download-button";
import { PlatformAwareDownload } from "@/components/platform-aware-download";

export const metadata: Metadata = {
  title: "Download",
  description:
    "Download myRP.build — the ox_overextended FiveM resource builder. Windows-first desktop app. Describe a resource in plain English and it writes and loads it on your server.",
};

const steps = [
  {
    icon: Rocket,
    title: "Install & open the app",
    detail: `Run the ${siteConfig.platformNote} installer and launch ${siteConfig.name}. Sign in and you're ready to build.`,
  },
  {
    icon: FolderTree,
    title: "Point it at your server",
    detail:
      "Aim the app at your server's resources/[local]/ folder so generated resources land exactly where FXServer expects them.",
  },
  {
    icon: MessageSquare,
    title: "Describe a resource in plain English",
    detail:
      "Say what you want — a job, a shop, a UI, an ox_target interaction. No boilerplate, no wrong framework, no copy-paste.",
  },
  {
    icon: Rocket,
    title: "It writes & loads it on your server",
    detail:
      "myRP.build writes a complete, ox-native resource — manifest, server, client, config — straight to your server, ready to run.",
  },
];

export default function DownloadPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,color-mix(in_oklch,var(--color-primary)_18%,transparent),transparent)]" />
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-24">
          <h1 className="max-w-3xl text-balance text-3xl font-bold tracking-tight sm:text-5xl">
            Download {siteConfig.name}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
            Describe it. Get a working ox_overextended resource on your server —
            no copy-paste, no boilerplate.
          </p>
          <div className="mt-10 flex w-full justify-center">
            <PlatformAwareDownload />
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section className="border-b py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight">What to expect</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              From install to a running resource in four steps.
            </p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <li key={step.title}>
                  <Card className="h-full">
                    <CardContent className="flex gap-4 p-6">
                      <div className="flex flex-col items-center gap-2">
                        <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span
                          className="text-sm font-semibold text-muted-foreground"
                          aria-hidden="true"
                        >
                          {i + 1}
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="font-semibold">
                          <span className="sr-only">{`Step ${i + 1}: `}</span>
                          {step.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {step.detail}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Need a hand getting set up?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            The setup guide walks you through pointing the app at your server.
            Or ask in the community — we&apos;re around.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/docs">
                <BookOpen /> Read the setup guide
              </Link>
            </Button>
            <Button variant="ghost" size="lg" asChild>
              <DiscordLink>
                Join the Discord <ArrowRight />
              </DiscordLink>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
