"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // Icons are driven by the `.dark` class (set by next-themes), so there's no
  // hydration mismatch and no mount flag needed. Sun shows in dark mode, Moon
  // in light.
  return (
    <button
      type="button"
      aria-label="Toggle light / dark mode"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="flex size-9 items-center justify-center rounded-md border border-border/70 bg-surface/40 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
    >
      <Sun className="hidden size-4 [.dark_&]:block" />
      <Moon className="size-4 [.dark_&]:hidden" />
    </button>
  );
}

/**
 * Theme toggle for the Fumadocs nav slot. Fumadocs renders `nav.children` in
 * the mobile subnav (inside a `flex-1` wrapper, so it floats left of the menu
 * button) and the desktop sidebar header. The site-header's bordered button
 * looks foreign next to Fumadocs' borderless ghost `icon-sm` controls, so this
 * variant matches them (ghost hover, fd tokens, size-4.5 icon) and uses
 * `ms-auto` + `w-fit` to sit flush right, grouped with the sidebar trigger.
 */
export function DocsThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle light / dark mode"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="ms-auto flex w-fit items-center justify-center rounded-md p-2 text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
    >
      <Sun className="hidden size-4.5 [.dark_&]:block" />
      <Moon className="size-4.5 [.dark_&]:hidden" />
    </button>
  );
}
