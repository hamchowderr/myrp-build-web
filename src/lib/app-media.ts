// Real captures of the myRP.build desktop app (dev build v0.1.2, Nov 2026),
// recorded against a scratch FiveM server. Files live in public/media/app/.
const M = (file: string) => `/media/app/${file}`;

export const heroLoop = {
  sources: [
    { src: M("hero-loop.webm"), type: "video/webm" },
    { src: M("hero-loop.mp4"), type: "video/mp4" },
  ],
  poster: M("hero-loop-poster.webp"),
  width: 840,
  height: 900,
  label: "myRP.build working through a build: the plan checklist ticks off while a specialist writes the Lua",
};

export const generationVideo = {
  sources: [{ src: M("generation-fuel-shop.mp4"), type: "video/mp4" }],
  poster: M("generation-fuel-shop-poster.webp"),
  width: 1440,
  height: 900,
  label:
    "Screen recording: typing a request for a fuel station shop, then myRP.build planning, writing, validating and security-checking the resource (sped up)",
};

export interface AppShot {
  src: string;
  alt: string;
  caption: string;
  tag: string;
}

export const appShots: AppShot[] = [
  {
    src: M("home-empty.webp"),
    alt: "The myRP.build window asking what you want to build, with example prompts",
    caption: "Start with a sentence. Example prompts get you going.",
    tag: "Describe it",
  },
  {
    src: M("conversation-tools.webp"),
    alt: "A conversation where the validator flags a missing ox_lib load and the agent fixes it",
    caption: "Every build is checked. Mistakes get caught and fixed before you see them.",
    tag: "Checked",
  },
  {
    src: M("file-view-fuel-shop.webp"),
    alt: "The finished fuel shop build next to its server-side Lua file",
    caption: "Real files on disk: fxmanifest, client, server and config.",
    tag: "Your files",
  },
];
