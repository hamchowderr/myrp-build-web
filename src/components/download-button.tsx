"use client";

import * as React from "react";
import { Download } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { VariantProps } from "class-variance-authority";

type Props = {
  className?: string;
  children?: React.ReactNode;
  showIcon?: boolean;
} & VariantProps<typeof buttonVariants>;

export function DownloadButton({
  className,
  children,
  variant = "default",
  size = "default",
  showIcon = true,
}: Props) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a
        href={siteConfig.downloadUrl}
        onClick={() => track("download_click", { source: "cta" })}
        rel="noopener"
      >
        {showIcon && <Download />}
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
