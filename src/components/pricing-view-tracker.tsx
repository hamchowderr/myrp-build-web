"use client";

import * as React from "react";

import { track } from "@/lib/analytics";

/**
 * Client-only side-effect: fires the `pricing_view` funnel event on mount.
 * Rendered (returning null) inside the server Pricing page so the page itself
 * can stay a server component and export `metadata`.
 */
export function PricingViewTracker() {
  React.useEffect(() => {
    track("pricing_view");
  }, []);

  return null;
}
