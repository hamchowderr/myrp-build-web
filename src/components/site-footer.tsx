import Link from "next/link";
import { MessageCircle } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { NewsletterForm } from "@/components/newsletter-form";
import { DiscordLink } from "@/components/download-button";

const footerNav = [
  {
    title: "Product",
    links: [
      { title: "Features", href: "/#features" },
      { title: "Pricing", href: "/pricing" },
      { title: "Download", href: "/download" },
      { title: "Docs", href: "/docs" },
    ],
  },
  {
    title: "Community",
    links: [
      { title: "Discord", href: siteConfig.discordUrl, external: true },
      { title: "YouTube", href: siteConfig.youtubeUrl, external: true },
      { title: "X / Twitter", href: siteConfig.twitterUrl, external: true },
    ],
  },
  {
    title: "Legal",
    links: [
      { title: "Privacy", href: "/privacy" },
      { title: "Terms", href: "/terms" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border/60 bg-surface/20">
      <div className="absolute inset-x-0 top-0 h-px rule-neon opacity-50" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_2fr]">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-md bg-primary font-mono text-sm font-bold text-primary-foreground glow-cyan">
                {">_"}
              </span>
              <span className="font-mono text-[15px] font-semibold tracking-tight">
                myRP<span className="text-primary">.build</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              The ox-native FiveM resource builder. Get the GTA-6 RP build window
              updates straight to your inbox.
            </p>
            <NewsletterForm />
            <DiscordLink className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary">
              <MessageCircle className="size-4" />
              Join the Discord
            </DiscordLink>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h3 className="mb-3 text-sm font-semibold">{group.title}</h3>
                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link.title}>
                      {"external" in link && link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.title}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.title}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. An Otaku Solutions
            product.
          </p>
          <p>Built for ox_overextended · Windows first.</p>
        </div>
      </div>
    </footer>
  );
}
