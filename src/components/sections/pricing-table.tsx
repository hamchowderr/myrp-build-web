import { Check } from "lucide-react";

import { plans } from "@/data/plans";
import type { Plan } from "@/data/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { DownloadButton } from "@/components/download-button";
import { cn } from "@/lib/utils";

// Every tier ships the same builder — the only difference is how many things
// you can build per month (count comes from plans.ts).
const SHARED_FEATURES = [
  "Build anything — shops, jobs, cars, gangs, and more",
  "Added straight into your game, ready to play",
  "No coding and no setup on your end",
  "Made to work the first time, every time",
] as const;

// Audience framing per tier (presentation only — keeps generated data pure).
// A plan belongs to a workspace, so a team on one plan shares its build pool.
const BEST_FOR: Record<Plan["id"], string> = {
  free: "Trying it out",
  starter: "Solo builders",
  pro: "Active developers",
  studio: "Studios & teams",
};

export function PricingTable() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {plans.map((plan) => (
        <Card
          key={plan.id}
          className={cn(
            "flex flex-col",
            plan.featured && "border-primary shadow-md"
          )}
        >
          <CardContent className="flex flex-1 flex-col gap-5 p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              {plan.featured && <Badge>Most popular</Badge>}
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                {BEST_FOR[plan.id]}
              </p>
              <p className="mt-2 text-3xl font-bold tracking-tight">{plan.price}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {plan.monthlyGenerations} builds a month
              </p>
            </div>

            <ul className="flex flex-1 flex-col gap-2.5">
              {SHARED_FEATURES.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <DownloadButton
              size="lg"
              variant={plan.featured ? "default" : "outline"}
              className="w-full"
            >
              Get {plan.name}
            </DownloadButton>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
