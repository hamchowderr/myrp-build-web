import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { createElement } from "react";
import { ArrowLeft } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { DocsThemeToggle } from "@/components/theme-toggle";

/**
 * Shared options for the Fumadocs /docs subtree. The docs route has no site
 * header (it lives outside the (site) group), so all nav lives in the Fumadocs
 * sidebar: the title links home, an explicit "Back to site" link makes the way
 * out obvious, and a docs-styled theme toggle (DocsThemeToggle, matched to
 * Fumadocs' own ghost nav buttons) sits in the nav slot where a theme switch
 * is conventionally expected. Fumadocs' own theme switch is disabled —
 * next-themes owns light/dark globally.
 */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: "myRP.build docs",
      url: "/",
      // Rendered in the sidebar header on desktop (DocsLayout has no desktop
      // top navbar) and in the mobile subnav. ThemeToggle is a self-contained
      // 'use client' control, so the client boundary is crossed at render —
      // this module stays server-safe.
      children: createElement(DocsThemeToggle),
    },
    links: [
      {
        type: "main",
        text: "Back to site",
        url: "/",
        // Fumadocs renders [icon, text] as an array, so the icon needs a stable
        // React key.
        icon: createElement(ArrowLeft, {
          key: "back-to-site-icon",
          className: "size-4",
        }),
      },
    ],
    githubUrl: siteConfig.githubUrl,
    themeSwitch: { enabled: false },
  };
}
