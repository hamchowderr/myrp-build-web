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
  Server,
  Check,
} from "lucide-react";

import { siteConfig } from "@/lib/site";
import { features } from "@/data/features";
import { oxModules } from "@/data/ox-modules";
import { examples } from "@/data/examples";
import { plans } from "@/data/plans";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DownloadButton, DiscordLink } from "@/components/download-button";
import { PromptDemo } from "@/components/sections/prompt-demo";

// Map a feature's source-derived title to an icon. Falls back to Code2.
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

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,color-mix(in_oklch,var(--color-primary)_18%,transparent),transparent)]" />
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32">
          <Badge variant="outline" className="mb-6 gap-1.5">
            <Server className="size-3" /> ox_overextended native · Windows first
          </Badge>
          <h1 className="max-w-3xl text-balance text-4xl font-bold tracking-tight sm:text-6xl">
            {siteConfig.tagline}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
            {siteConfig.description}
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <DownloadButton size="lg" />
            <Button variant="outline" size="lg" asChild>
              <Link href="/#demo">
                See it build <ArrowRight />
              </Link>
            </Button>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            {siteConfig.platformNote} · Free to start, {plans[0].monthlyGenerations}{" "}
            generations/month
          </p>
        </div>
      </section>

      {/* Prompt → resource demo */}
      <section id="demo" className="border-b py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              From a sentence to a working resource
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Describe what you want. myRP.build writes a complete, ox-native
              resource — manifest, server, client, config — straight to your
              server. No copy-paste.
            </p>
          </div>
          <PromptDemo examples={examples} />
        </div>
      </section>

      {/* Features (derived from the app's system prompt) */}
      <section id="features" className="border-b py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Built by a senior ox developer that lives in your stack
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              Every generation follows real ox_overextended conventions —
              server-authoritative logic, validated events, correct manifests.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = FEATURE_ICONS[feature.title] ?? Code2;
              return (
                <Card key={feature.title}>
                  <CardContent className="space-y-3 p-6">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="font-semibold">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.detail}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ox modules */}
      <section className="border-b py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              The whole ox stack, used correctly
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              No ESX. No QBCore. myRP.build targets the Overextended ecosystem
              exclusively.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {oxModules.map((mod) => (
              <Card key={mod.id}>
                <CardContent className="p-5">
                  <p className="font-mono text-sm font-semibold text-primary">
                    {mod.id}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{mod.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="border-b py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Start free. Scale when you ship.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Subscriptions are handled inside the app — the site just shows you
              the tiers.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                className={plan.featured ? "border-primary shadow-md" : ""}
              >
                <CardContent className="space-y-3 p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{plan.name}</h3>
                    {plan.featured && <Badge>Popular</Badge>}
                  </div>
                  <p className="text-2xl font-bold">{plan.price}</p>
                  <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Check className="size-4 text-primary" />
                    {plan.gensLabel} / month
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button variant="outline" asChild>
              <Link href="/pricing">
                Compare plans <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Build your server before the rush
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            The GTA-6 RP window is coming. Get the tool now, build your audience,
            and be ready.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
