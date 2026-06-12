/**
 * Site-wide configuration. A few values are PRD "open questions" — marked TODO.
 * They are isolated here so they can be set in one place when decided.
 */
export const siteConfig = {
  name: "myRP.build",
  // Plain-language positioning for newcomers (keeps "FiveM" for findability).
  tagline: "Build your own GTA-style roleplay server, just by describing it.",
  description:
    "myRP.build is a Windows app that builds your GTA-style roleplay server for you. Describe what you want — shops, jobs, cars, gangs — and it adds it straight to your FiveM server. No coding required.",
  url: "https://myrp.build",
  ogImageAlt: "myRP.build — the ox-native FiveM resource builder",

  // Pre-launch gate. While true, every Download CTA becomes a "coming soon"
  // state that points at Discord instead of the installer, and /download shows
  // a coming-soon page. Flip to false at launch to re-enable real downloads.
  comingSoon: true,

  // TODO(open-question: download artifact source) — point at the published
  // installer (GitHub Releases or a hosted, signed asset). Windows-first at launch.
  downloadUrl: "https://github.com/hamchowderr/myrp-build/releases/latest",
  platformNote: "Windows 10/11 · 64-bit",

  // TODO(open-question: community links) — confirm the real handles.
  discordUrl: "https://discord.gg/zZedmgxHvP",
  twitterUrl: "https://x.com/myrpbuild",
  twitterHandle: "@myrpbuild",
  instagramUrl: "https://instagram.com/myrpbuild",
  youtubeUrl: "https://youtube.com/@myrpbuild",
  githubUrl: "https://github.com/hamchowderr/myrp-build",

  // Newsletter: provider-agnostic. The form POSTs to this endpoint if set; until
  // a provider is chosen (PRD open question) it falls back to a mailto/no-op.
  // Set NEXT_PUBLIC_NEWSLETTER_ENDPOINT in the environment (e.g. a Buttondown/
  // Loops/ConvertKit form action URL).
  newsletterEndpoint: process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT || "",
} as const;

export const mainNav = [
  { title: "How it works", href: "/#demo" },
  { title: "Pricing", href: "/#pricing" },
  { title: "Docs", href: "/docs" },
] as const;

export type SiteConfig = typeof siteConfig;
