"use client";

import * as React from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { VariantProps } from "class-variance-authority";

// Windows logo (Simple Icons glyph, 24×24, currentColor) — the proper mark for
// a Windows download CTA, in place of a generic download arrow.
function WindowsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
    </svg>
  );
}

type Props = {
  className?: string;
  children?: React.ReactNode;
  showIcon?: boolean;
  /**
   * Label to show while the site is in the pre-launch `comingSoon` state.
   * Independent of `children` (the live-download label) so the launch flip
   * doesn't drag a coming-soon label into the real Download button.
   */
  comingSoonLabel?: string;
} & VariantProps<typeof buttonVariants>;

export function DownloadButton({
  className,
  children,
  variant = "default",
  size = "default",
  showIcon = true,
  comingSoonLabel,
}: Props) {
  // Pre-launch: there's no installer to download yet, so the button is a
  // plain, disabled "Coming soon" state — Windows icon, no link. Discord
  // lives in its own dedicated links so it isn't repeated on every CTA.
  if (siteConfig.comingSoon) {
    return (
      <Button
        variant={variant}
        size={size}
        className={className}
        disabled
        aria-disabled="true"
      >
        {showIcon && <WindowsIcon className="size-4" />}
        {comingSoonLabel ?? "Coming soon"}
      </Button>
    );
  }

  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a
        href={siteConfig.downloadUrl}
        onClick={() => track("download_click", { source: "cta" })}
        rel="noopener"
      >
        {showIcon && <WindowsIcon className="size-4" />}
        {children ?? "Download for Windows"}
      </a>
    </Button>
  );
}

export function DiscordLink({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={siteConfig.discordUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("discord_click")}
      className={cn(className)}
    >
      {children}
    </a>
  );
}
