import { Check } from "lucide-react";

import { plans } from "@/data/plans";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { DownloadButton } from "@/components/download-button";
import { cn } from "@/lib/utils";

// Shared, source-truthful capabilities. Every tier ships the same builder —
// the only differentiator is the monthly generation count (from plans.ts).
const SHARED_FEATURES = [
  "ox_overextended resources written straight to your server",
  "All ox modules — ox_core, ox_inventory, ox_target, ox_lib, oxmysql",
  "Server-authoritative logic with validated events",
  "Correct fxmanifest.lua and cfx.re build standards",
] as const;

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
              <p className="text-3xl font-bold tracking-tight">{plan.price}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {plan.gensLabel} / month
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
