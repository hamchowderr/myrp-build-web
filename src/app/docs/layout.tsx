import type { CSSProperties, ReactNode } from "react";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { RootProvider } from "fumadocs-ui/provider/next";

import { source } from "@/lib/source";
import { baseOptions } from "@/lib/layout.shared";
import { DocsViewTracker } from "./docs-view-tracker";

// Fumadocs' stock DocsLayout grid centers the WHOLE block (incl. sidebar) with
// `1fr` gutter columns, and relies on the sidebar's `bg-fd-card` bleeding across
// the left gutter as the visual anchor. On a wide screen that makes the sidebar
// card enormous (left gutter + 268px) with the nav floating at its right edge.
// Override only the COLUMN track via the documented `containerProps`: leading
// gutter 0 (sidebar flush-left at its natural 268px), main `1fr` (the #nd-page
// article is already `max-w-[900px] mx-auto`, so it stays centred and
// readable), trailing gutter 0 (TOC flush-right). The row/area template is
// copied verbatim from fumadocs-ui 16.9 (layouts/docs/slots/container) so only
// the columns change; `var(--fd-sidebar-col)` keeps the collapse behaviour.
const docsGrid: CSSProperties = {
  gridTemplate: `"sidebar sidebar header toc toc"
"sidebar sidebar toc-popover toc toc"
"sidebar sidebar main toc toc" 1fr / 0 var(--fd-sidebar-col) minmax(0, 1fr) var(--fd-toc-width) 0`,
};

// RootProvider is scoped to /docs (not the root layout) so it doesn't collide
// with the site's own theming. next-themes owns light/dark globally, so
// Fumadocs' theme manager is disabled. Search has no backend wired yet, so the
// search box is disabled rather than shown as a dead control.
export default function DocsRouteLayout({ children }: { children: ReactNode }) {
  return (
    <RootProvider theme={{ enabled: false }} search={{ enabled: false }}>
      <DocsLayout
        tree={source.getPageTree()}
        {...baseOptions()}
        containerProps={{ style: docsGrid }}
      >
        <DocsViewTracker />
        {children}
      </DocsLayout>
    </RootProvider>
  );
}
