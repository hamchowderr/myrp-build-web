import type { Metadata } from "next";
import { Info } from "lucide-react";

import { plans } from "@/data/plans";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { PricingTable } from "@/components/sections/pricing-table";
import { PricingViewTracker } from "@/components/pricing-view-tracker";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Display-only pricing tiers for myRP.build, the ox_overextended FiveM resource builder. Every tier ships the same builder — the only difference is the monthly generation count. Subscribe inside the desktop app; the website never processes payments.",
};

const faqs = [
  {
    q: "Why is there no checkout here?",
    a: "The website is display-only — it never processes payments. After you download the desktop app, you pick and manage your subscription inside the app itself. This page just shows you the tiers up front.",
  },
  {
    q: "What counts as a generation?",
    a: "One generation is one prompt that produces a complete ox_overextended resource written to your server — manifest, server, client, and config. Your plan's monthly generation cap is what changes between tiers; the builder itself is the same on every plan.",
  },
  {
    q: "Can I start free?",
    a: `Yes. The Free tier gives you ${plans[0].monthlyGenerations} generations per month at no cost — no card required. Download the app and start building, then subscribe inside the app whenever you need more.`,
  },
  {
    q: "Is it really ox-only?",
    a: "Yes — myRP.build targets the Overextended (ox_overextended) ecosystem exclusively. No ESX, no QBCore. Every generation follows real ox conventions across ox_core, ox_inventory, ox_target, ox_lib, and oxmysql.",
  },
] as const;

export default function PricingPage() {
  return (
    <>
      <PricingViewTracker />

      {/* Header */}
      <section className="relative overflow-hidden border-b border-border/60 bg-dusk py-20 scanlines sm:py-24">
        <div className="absolute inset-0 -z-10 bg-grid opacity-30" />
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <h1 className="font-display text-4xl sm:text-6xl">
            Start free.{" "}
            <span className="text-primary [text-shadow:0_0_36px_color-mix(in_oklch,var(--primary)_55%,transparent)]">
              Scale when you ship.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-muted-foreground">
            Every tier ships the exact same ox-native builder. The only thing
            that changes is how many resources you can generate each month.
          </p>

          <p className="mx-auto mt-6 flex max-w-xl items-center justify-center gap-2 rounded-lg border border-border/70 bg-surface/50 px-4 py-3 text-sm text-muted-foreground">
            <Info className="size-4 shrink-0 text-primary" aria-hidden="true" />
            Subscribe inside the app — the website never processes payments.
          </p>
        </div>
      </section>

      {/* Tier comparison */}
      <section className="border-b py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="sr-only">Plans</h2>
          <PricingTable />
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Downloading is free. Pick a plan inside the desktop app after
            install — there is no checkout on this site.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="font-display text-3xl sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
