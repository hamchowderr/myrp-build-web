"use client";

import { useEffect } from "react";

import { track } from "@/lib/analytics";

/**
 * Fires a single `docs_view` analytics event when any docs page mounts.
 * Renders nothing — it exists purely for the funnel metric.
 */
export function DocsViewTracker() {
  useEffect(() => {
    track("docs_view");
  }, []);

  return null;
}
