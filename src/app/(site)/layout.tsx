import type { ReactNode } from "react";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

/**
 * Chrome for the marketing + blog routes: the site's sticky SiteHeader and
 * SiteFooter. The /docs route lives OUTSIDE this group (directly under app/),
 * so Fumadocs' DocsLayout owns the full viewport there — no site header bolted
 * on top, which is what kept fighting Fumadocs' sidebar/grid model.
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
