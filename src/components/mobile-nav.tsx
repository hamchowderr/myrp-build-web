"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { mainNav } from "@/lib/site";
import { DownloadButton } from "@/components/download-button";

export function MobileNav() {
  const [open, setOpen] = React.useState(false);

  // Lock body scroll while the menu is open.
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex size-9 items-center justify-center rounded-md border border-border/70 bg-surface/40 text-foreground transition-colors hover:border-primary/50 hover:text-primary"
      >
        {open ? <X className="size-4" /> : <Menu className="size-4" />}
      </button>

      {open && (
        <div className="fixed inset-x-0 top-16 z-40 border-b border-border/60 bg-background/95 backdrop-blur-xl">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-medium text-foreground/90 transition-colors hover:bg-surface/60 hover:text-primary"
              >
                {item.title}
              </Link>
            ))}
            <div className="mt-3">
              <DownloadButton size="lg" className="w-full" />
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
