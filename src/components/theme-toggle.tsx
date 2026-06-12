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
