import type { Metadata } from "next";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { posts } from "./posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides and tutorials for building ox_overextended FiveM resources — ox_core, ox_lib, ox_inventory, ox_target — and getting your roleplay server ready for the GTA 6 window.",
  robots: { index: true },
  alternates: { canonical: "/blog" },
};

// Format an ISO date (YYYY-MM-DD) for display without timezone drift.
function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16">
      {/* Hero */}
      <header className="mb-12 max-w-2xl">
        <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          The myRP.build blog
        </h1>
        <p className="mt-4 text-pretty text-lg text-muted-foreground">
          Practical guides for building on the ox_overextended stack — written
          for FiveM developers and roleplay server owners. Learn the manual way,
          then ship it faster by generating it.
        </p>
      </header>

      {/* Post grid */}
      <div className="grid gap-6 sm:grid-cols-2">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block focus:outline-none"
          >
            <Card className="h-full transition-colors group-hover:border-primary/60 group-focus-visible:border-primary">
              <CardContent className="flex h-full flex-col gap-3 p-6">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  {post.readingTime && (
                    <>
                      <span aria-hidden>·</span>
                      <span>{post.readingTime}</span>
                    </>
                  )}
                </div>
                <h2 className="text-xl font-semibold tracking-tight group-hover:text-primary">
                  {post.title}
                </h2>
                <p className="text-sm leading-6 text-muted-foreground">
                  {post.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="muted">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
