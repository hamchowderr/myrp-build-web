"use client";

import * as React from "react";
import { Loader2, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/lib/site";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

export function NewsletterForm({ className }: { className?: string }) {
  const [status, setStatus] = React.useState<Status>("idle");
  const [error, setError] = React.useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = new FormData(form).get("email")?.toString().trim();
    if (!email) return;

    setStatus("loading");
    setError("");

    // Until a provider is wired (NEXT_PUBLIC_NEWSLETTER_ENDPOINT), record the
    // intent locally and confirm — so the funnel is testable end to end.
    if (!siteConfig.newsletterEndpoint) {
      track("newsletter_signup", { provider: "unconfigured" });
      setStatus("success");
      return;
    }

    try {
      const res = await fetch(siteConfig.newsletterEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error(`Subscribe failed (${res.status})`);
      track("newsletter_signup", { provider: "configured" });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "success") {
    return (
      <div
        className={cn(
          "flex items-center gap-2 text-sm text-primary",
          className
        )}
      >
        <CheckCircle2 className="size-4" />
        You&apos;re on the list — watch your inbox.
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn("flex w-full max-w-sm flex-col gap-2", className)}
    >
      <div className="flex gap-2">
        <Input
          type="email"
          name="email"
          required
          placeholder="you@server.gg"
          aria-label="Email address"
          disabled={status === "loading"}
        />
        <Button type="submit" disabled={status === "loading"}>
          {status === "loading" ? (
            <>
              <Loader2 className="animate-spin" /> Joining
            </>
          ) : (
            "Subscribe"
          )}
        </Button>
      </div>
      {status === "error" && (
        <p className="text-xs text-destructive">{error}</p>
      )}
      <p className="text-xs text-muted-foreground">
        Updates on the GTA-6 RP build window. No spam, unsubscribe anytime.
      </p>
    </form>
  );
}
