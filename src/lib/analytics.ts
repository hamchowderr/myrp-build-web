"use client";

import { track as vercelTrack } from "@vercel/analytics";

/**
 * Named conversion events for the funnel (PRD → North Star).
 * Keep this union in sync with the events the PRD calls out.
 */
export type AnalyticsEvent =
  | "download_click"
  | "coming_soon_click"
  | "pricing_view"
  | "docs_view"
  | "newsletter_signup"
  | "discord_click";

export function track(
  event: AnalyticsEvent,
  data?: Record<string, string | number | boolean | null>
) {
  try {
    vercelTrack(event, data);
  } catch {
    // analytics must never break the UI
  }
}
