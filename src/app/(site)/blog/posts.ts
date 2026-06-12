/**
 * Blog post registry — the single source of truth the blog index reads.
 *
 * This is a manual registry (no filesystem scanning): each MDX post under
 * `src/app/blog/<slug>/page.mdx` gets a matching entry here so the index can
 * list it with title, description, date, and tags. Keep entries newest-first.
 *
 * When you add a new post:
 *   1. create `src/app/blog/<slug>/page.mdx` (starts with `export const metadata`)
 *   2. add an entry to the top of `posts` below with the same slug
 */
export interface Post {
  /** URL segment — must match the folder name under `src/app/blog/`. */
  slug: string;
  /** SEO title shown on the card and used as the page heading. */
  title: string;
  /** One-to-two sentence summary for the card and meta description. */
  description: string;
  /** ISO date (YYYY-MM-DD), used for display and ordering. */
  date: string;
  /** Topic/keyword tags rendered as badges. */
  tags: string[];
  /** Optional human-readable reading-time estimate, e.g. "6 min read". */
  readingTime?: string;
}

export const posts: Post[] = [
  {
    slug: "ox-core-carwash-tutorial",
    title: "How to Build an ox_core Carwash Resource (the Fast Way)",
    description:
      "A practical guide to building a FiveM carwash resource on the ox stack — ox_target zones, server-side ox_core payments, and ox_lib progress bars — plus how to generate the whole thing from one prompt.",
    date: "2026-06-08",
    tags: ["ox_core", "tutorial", "carwash"],
    readingTime: "7 min read",
  },
  {
    slug: "gta-6-fivem-rp-server-setup",
    title: "Getting Your FiveM RP Server Ready for the GTA 6 Window",
    description:
      "Why ox_overextended is the modern FiveM stack, the core resources every roleplay server needs, and how to build them fast so you're ready before the GTA 6 PC rush.",
    date: "2026-06-07",
    tags: ["GTA 6", "server setup", "roleplay"],
    readingTime: "8 min read",
  },
];
