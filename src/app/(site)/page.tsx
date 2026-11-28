import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Wand2, Server, Zap, ShieldCheck } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { plans } from "@/data/plans";
import { heroImage, showcase } from "@/lib/images";
import { Button } from "@/components/ui/button";
import { DownloadButton, DiscordLink } from "@/components/download-button";
import { DiscordIcon } from "@/components/social-icons";
import { AppVideo, AppWindow } from "@/components/media/app-video";
import { RealApp } from "@/components/sections/real-app";
import { heroLoop } from "@/lib/app-media";
import { CityLights } from "@/components/sections/city-lights";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Compare } from "@/components/sections/compare";
import { ForStudios } from "@/components/sections/for-studios";
import { PricingTable } from "@/components/sections/pricing-table";
import { Showcase } from "@/components/sections/showcase";
import { Faq } from "@/components/sections/faq";
import { JsonLd } from "@/components/json-ld";
import {
  organizationSchema,
  websiteSchema,
  softwareApplicationSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const benefits = [
  {
    icon: Wand2,
    title: "No coding. Ever.",
    detail:
      "You describe what you want in plain English, and myRP.build does all the building. There's nothing to write and nothing to learn.",
  },
  {
    icon: Server,
    title: "Straight into your game",
    detail:
      "It adds your new shop, job, or car right into your server. No copy-pasting code, no fiddly setup, no files to move around.",
  },
  {
    icon: Zap,
    title: "Ready in seconds",
    detail:
      "What used to take hours of work and a pile of fiddly scripts now takes one sentence and a few seconds.",
  },
  {
    icon: ShieldCheck,
    title: "Made to actually work",
    detail:
      "Everything is built the right way for modern servers, so it runs the first time. No broken scripts, no clashing add-ons.",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          websiteSchema(),
          softwareApplicationSchema(),
        ]}
      />

      {/* ── Hero (photo + Ken Burns + parallax) ──────────────── */}
      {/* `dark` keeps this photographic band dark in both themes (light text
          on a night-city photo stays legible). */}
      <section className="dark relative overflow-hidden border-b border-border/60 bg-background text-foreground">
        {/* photo layer */}
        <div className="absolute inset-x-0 -top-[12%] -z-20 h-[124%] parallax-up">
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            priority
            sizes="100vw"
            className="ken-burns object-cover"
          />
        </div>
        {/* legibility scrims + neon atmosphere — light enough that the city
            photo reads, dark enough (esp. via text-shadow) to keep text AA */}
        <div className="absolute inset-0 -z-10 bg-background/35" />
        <div className="absolute inset-0 -z-10 bg-dusk opacity-55" />
        <div className="absolute inset-0 -z-10 bg-grid opacity-10" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 via-background/20 to-background" />
        {/* animated city lights over the skyline */}
        <CityLights />

        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32">
          <span
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/50 px-3.5 py-1.5 text-xs text-foreground/80 opacity-0 backdrop-blur [animation:rise-in_0.7s_ease-out_forwards]"
            style={{ animationDelay: "0ms" }}
          >
            <span className="size-1.5 rounded-full bg-primary glow-cyan" />
            Get your roleplay world ready for the GTA 6 wave
          </span>

          <h1
            className="font-display text-balance text-5xl leading-[0.9] opacity-0 [animation:rise-in_0.7s_ease-out_forwards] [text-shadow:0_2px_30px_rgba(0,0,0,0.5)] sm:text-7xl md:text-8xl"
            style={{ animationDelay: "80ms" }}
          >
            Describe it.{" "}
            <span className="text-primary [text-shadow:0_0_40px_color-mix(in_oklch,var(--primary)_60%,transparent)]">
              Play it.
            </span>
          </h1>

          <p
            className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-foreground opacity-0 [animation:rise-in_0.7s_ease-out_forwards] [text-shadow:0_1px_16px_rgba(0,0,0,0.8)]"
            style={{ animationDelay: "160ms" }}
          >
            Run your own GTA-style roleplay world: your shops, your jobs, your
            gangs, your rules. Just say what you want, and myRP.build builds it
            and drops it straight into your game. No code, no copy-paste, no
            headaches.
          </p>

          <div
            className="mt-9 flex flex-col items-center gap-3 opacity-0 [animation:rise-in_0.7s_ease-out_forwards] sm:flex-row"
            style={{ animationDelay: "240ms" }}
          >
            <DownloadButton size="lg" />
            <Button variant="outline" size="lg" asChild>
              <Link href="#demo">
                See how it works <ArrowRight />
              </Link>
            </Button>
          </div>
          <p
            className="mt-3 text-xs text-foreground/70 opacity-0 [animation:rise-in_0.7s_ease-out_forwards]"
            style={{ animationDelay: "300ms" }}
          >
            {siteConfig.platformNote} · free to start, {plans[0].monthlyGenerations}{" "}
            builds a month
          </p>

          <div
            className="mt-14 w-full opacity-0 [animation:rise-in_0.8s_ease-out_forwards]"
            style={{ animationDelay: "420ms" }}
          >
            <AppWindow className="mx-auto max-w-xl text-left">
              <AppVideo {...heroLoop} ambient />
            </AppWindow>
            <p className="mt-3 text-xs text-foreground/70">
              The real app, mid-build. Not a mockup.
            </p>
          </div>
        </div>
      </section>

      {/* ── How it works / benefits ──────────────────────────── */}
      <section id="demo" className="border-b border-border/60 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center reveal">
            <h2 className="font-display text-4xl sm:text-5xl">
              From a sentence to something you can play
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Describe what you want and myRP.build builds the resource and drops
              it straight into your server, ready to play. Total beginner or
              seasoned dev, it skips the boring part.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="reveal rounded-xl border border-border/70 bg-surface/40 p-6"
                >
                  <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {b.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Real recording of a build ────────────────────────── */}
      <RealApp />

      {/* ── How it actually works (substance) ────────────────── */}
      <HowItWorks />

      {/* ── Honest comparison + ox-only headline ─────────────── */}
      <Compare />

      {/* ── For studios & teams (pro builder audience) ───────── */}
      <ForStudios />

      {/* ── Image showcase (tilt + reveal) ───────────────────── */}
      <Showcase />

      {/* ── Pricing (inline — one-pager) ─────────────────────── */}
      <section id="pricing" className="border-b border-border/60 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center reveal">
            <h2 className="font-display text-4xl sm:text-5xl">
              Start free.{" "}
              <span className="text-primary [text-shadow:0_0_36px_color-mix(in_oklch,var(--primary)_55%,transparent)]">
                Scale when you ship.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Every plan ships the same builder. The only thing that changes is
              how many builds you get each month.
            </p>
          </div>
          <PricingTable />
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-muted-foreground">
            <span className="text-foreground">Building with a team?</span> A plan
            lives on a workspace, so a studio can share one plan and one build
            pool — invite your developers and the owner manages billing.
          </p>
        </div>
      </section>

      {/* ── FAQ (buyer objections + FAQPage schema) ──────────── */}
      <Faq />

      {/* ── Final CTA (parallax photo band) ──────────────────── */}
      <section className="dark relative overflow-hidden bg-background py-28 text-foreground sm:py-36">
        <div className="absolute inset-x-0 -top-[12%] -z-20 h-[124%] parallax-up">
          <Image
            src={showcase[0].src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-background/80" />
        <div className="absolute inset-0 -z-10 bg-dusk opacity-70" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/70 to-background" />

        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-5xl leading-[0.95] [text-shadow:0_2px_30px_rgba(0,0,0,0.5)] sm:text-6xl">
            Start building your
            <br />
            <span className="text-primary [text-shadow:0_0_40px_color-mix(in_oklch,var(--primary)_60%,transparent)]">
              world tonight
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-foreground/85">
            FiveM roleplay is one of the biggest things in gaming, and GTA 6 is
            about to bring a new wave of players. Whether you&apos;re starting
            fresh or building on the server you&apos;ve got, myRP.build gets you
            there faster. Free to try, no coding required.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <DownloadButton size="lg" />
            <Button variant="ghost" size="lg" asChild>
              <DiscordLink>
                <DiscordIcon className="size-4" />
                Join the community
              </DiscordLink>
            </Button>
          </div>
          <p className="mt-6 text-xs text-foreground/60">
            Made for FiveM roleplay servers (ox_overextended). {siteConfig.platformNote}.
          </p>
        </div>
      </section>
    </>
  );
}
