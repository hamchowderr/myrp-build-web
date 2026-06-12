import Link from "next/link";
import { BookOpen } from "lucide-react";

import { mainNav, siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { DownloadButton } from "@/components/download-button";
import { DiscordIcon } from "@/components/social-icons";
import { MobileNav } from "@/components/mobile-nav";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="h-px w-full rule-neon opacity-70" />
      <div className="relative mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="relative flex size-7 items-center justify-center rounded-md bg-primary font-mono text-sm font-bold text-primary-foreground glow-cyan">
            {">_"}
          </span>
          <span className="font-mono text-[15px] font-semibold tracking-tight">
            myRP<span className="text-primary">.build</span>
          </span>
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
          {mainNav.map((item) => (
            <Button
              key={item.href}
              variant="ghost"
              size="sm"
              asChild
              className="text-muted-foreground hover:text-foreground"
            >
              <Link href={item.href}>
                {item.title === "Docs" && <BookOpen className="size-4" />}
                {item.title}
              </Link>
            </Button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          {/* While coming-soon, the primary CTA already points to Discord —
              drop the redundant standalone glyph to avoid two Discord marks. */}
          {!siteConfig.comingSoon && (
            <a
              href={siteConfig.discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Join our Discord"
              className="flex size-9 items-center justify-center rounded-md border border-border/70 bg-surface/40 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <DiscordIcon className="size-4" />
            </a>
          )}
          <DownloadButton
            size="sm"
            comingSoonLabel="Coming soon"
            className="hidden md:inline-flex"
          >
            Download
          </DownloadButton>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
