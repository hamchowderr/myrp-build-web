import type { ReactNode } from "react";

/**
 * Layout for the blog section — intentionally a neutral passthrough.
 *
 * Each page owns its own container so widths can differ: the index (`/blog`)
 * uses a wide `max-w-5xl` grid, while each MDX post (`/blog/<slug>`) wraps its
 * body in a narrower `max-w-3xl` prose column. Keeping the layout free of
 * padding/width avoids double-constraining either one.
 */
export default function BlogLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
