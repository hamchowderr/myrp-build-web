import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { mainNav } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { DownloadButton } from "@/components/download-button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="h-px w-full rule-neon opacity-70" />
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="relative flex size-7 items-center justify-center rounded-md bg-primary font-mono text-sm font-bold text-primary-foreground glow-cyan">
            {">_"}
          </span>
          <span className="font-mono text-[15px] font-semibold tracking-tight">
            myRP<span className="text-primary">.build</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {mainNav.map((item) => (
            <Button
              key={item.href}
              variant="ghost"
              size="sm"
              asChild
              className="text-muted-foreground hover:text-foreground"
            >
              <Link href={item.href}>{item.title}</Link>
            </Button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <DownloadButton size="sm" showIcon={false}>
            Download <ChevronRight className="size-3.5" />
          </DownloadButton>
        </div>
      </div>
    </header>
  );
}
