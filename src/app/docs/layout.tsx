import Link from "next/link";
import type { ReactNode } from "react";

import { siteConfig } from "@/lib/site";
import { docsNav } from "./nav";
import { DocsViewTracker } from "./docs-view-tracker";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <DocsViewTracker />
      <div className="flex flex-col gap-10 md:flex-row md:gap-12">
        {/* Sidebar — hidden on mobile */}
        <aside className="hidden md:block md:w-56 md:shrink-0">
          <nav className="sticky top-24 space-y-1">
            <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Documentation
            </p>
            {docsNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {item.title}
              </Link>
            ))}
            <div className="mt-6 border-t pt-4 px-2">
              <a
                href={siteConfig.discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                Need help? Join Discord
              </a>
            </div>
          </nav>
        </aside>

        {/* Content */}
        <main className="min-w-0 flex-1">
          <article className="max-w-3xl">{children}</article>
        </main>
      </div>
    </div>
  );
}
