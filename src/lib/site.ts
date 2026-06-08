/**
 * Site-wide configuration. A few values are PRD "open questions" — marked TODO.
 * They are isolated here so they can be set in one place when decided.
 */
export const siteConfig = {
  name: "myRP.build",
  // The product one-liner — derived from the app's purpose (an ox_overextended
  // resource builder that writes straight to your server). Keep in sync with the
  // app's positioning.
  tagline: "Describe it. Get a working ox resource on your server.",
  description:
    "myRP.build is a desktop app that turns plain-English prompts into production-ready ox_overextended FiveM resources — written straight to your server. No copy-paste, no wrong framework, no boilerplate.",
  url: "https://myrp.build",
  ogImageAlt: "myRP.build — the ox-native FiveM resource builder",

  // TODO(open-question: download artifact source) — point at the published
  // installer (GitHub Releases or a hosted, signed asset). Windows-first at launch.
  downloadUrl: "https://github.com/hamchowderr/myrp-build/releases/latest",
  platformNote: "Windows 10/11 · 64-bit",

  // TODO(open-question: community links) — confirm the real invite/handles.
  discordUrl: "https://discord.gg/myrpbuild",
  twitterUrl: "https://x.com/myrpbuild",
  twitterHandle: "@myrpbuild",
  youtubeUrl: "https://youtube.com/@myrpbuild",
  githubUrl: "https://github.com/hamchowderr/myrp-build",

  // Newsletter: provider-agnostic. The form POSTs to this endpoint if set; until
  // a provider is chosen (PRD open question) it falls back to a mailto/no-op.
  // Set NEXT_PUBLIC_NEWSLETTER_ENDPOINT in the environment (e.g. a Buttondown/
  // Loops/ConvertKit form action URL).
  newsletterEndpoint: process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT || "",
} as const;

export const mainNav = [
  { title: "Features", href: "/#features" },
  { title: "Pricing", href: "/pricing" },
  { title: "Docs", href: "/docs" },
  { title: "Download", href: "/download" },
] as const;

export type SiteConfig = typeof siteConfig;
