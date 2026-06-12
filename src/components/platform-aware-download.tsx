"use client";

import * as React from "react";
import { Apple, MonitorSmartphone } from "lucide-react";

import { DownloadButton } from "@/components/download-button";
import { NewsletterForm } from "@/components/newsletter-form";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type Platform = "windows" | "other";

/**
 * Best-effort client-side OS sniff. Runs only after mount — SSR/first paint
 * always renders the Windows primary CTA (the launch platform) so there is no
 * layout shift for the common case.
 */
function detectPlatform(): Platform {
  if (typeof navigator === "undefined") return "windows";

  // userAgentData is the modern API; fall back to the legacy strings.
  const uaData = (
    navigator as Navigator & { userAgentData?: { platform?: string } }
  ).userAgentData;
  const hint = `${uaData?.platform ?? ""} ${navigator.platform ?? ""} ${
    navigator.userAgent ?? ""
  }`.toLowerCase();

  if (hint.includes("win")) return "windows";
  return "other";
}

const emptySubscribe = () => () => {};

/**
 * Read the platform via useSyncExternalStore: the server/hydration snapshot is
 * always "windows" (the launch platform — no layout shift for the common case),
 * and the client snapshot resolves the real OS. No setState-in-effect.
 */
function usePlatform(): Platform {
  return React.useSyncExternalStore(
    emptySubscribe,
    () => detectPlatform(),
    () => "windows"
  );
}

export function PlatformAwareDownload({ className }: { className?: string }) {
  const platform = usePlatform();

  // Pre-launch: no installer yet. Show a coming-soon state that routes to
  // Discord (the DownloadButton handles the link) instead of OS detection.
  if (siteConfig.comingSoon) {
    return (
      <div className={cn("flex flex-col items-center gap-4", className)}>
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">
          Coming soon
        </span>
        <DownloadButton size="lg" />
        <p className="max-w-sm text-sm text-muted-foreground">
          {siteConfig.name} isn&apos;t available to download yet — it&apos;s a{" "}
          {siteConfig.platformNote} app, launching soon. Join the Discord, or get
          an email the moment it&apos;s ready:
        </p>
        <div className="w-full max-w-sm">
          <div className="flex justify-center">
            <NewsletterForm />
          </div>
        </div>
      </div>
    );
  }

  // Hydration snapshot + Windows visitors get the prominent primary download.
  if (platform === "windows") {
    return (
      <div className={cn("flex flex-col items-center gap-3", className)}>
        <DownloadButton size="lg" />
        <p className="text-sm text-muted-foreground">{siteConfig.platformNote}</p>
      </div>
    );
  }

  // Non-Windows: be honest, offer the newsletter, still allow the download.
  return (
    <div
      className={cn(
        "flex w-full max-w-md flex-col items-center gap-5 text-center",
        className
      )}
    >
      <div className="flex flex-col items-center gap-3">
        <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Apple className="size-6" aria-hidden="true" />
        </span>
        <div className="space-y-1">
          <p className="font-semibold">Windows only for now</p>
          <p className="text-sm text-muted-foreground">
            {siteConfig.name} is a Windows desktop app. Mac/Linux aren&apos;t
            supported yet.
          </p>
        </div>
      </div>

      <div className="w-full space-y-2">
        <p className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
          <MonitorSmartphone className="size-4" aria-hidden="true" />
          Hear when more platforms land:
        </p>
        <div className="flex justify-center">
          <NewsletterForm />
        </div>
      </div>

      <DownloadButton variant="outline">
        Download Windows build anyway
      </DownloadButton>
    </div>
  );
}
