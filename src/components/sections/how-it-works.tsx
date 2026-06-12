import { MonitorDown, FolderInput, ScanSearch, BadgeCheck } from "lucide-react";

const steps = [
  {
    n: "01",
    title: "Describe it in the app",
    detail:
      "myRP.build is a Windows app, not a website. Open it, point it at your server once, and tell it what you want in plain English — like chatting with a developer who already knows your build.",
  },
  {
    n: "02",
    title: "It reads your server, then builds",
    detail:
      "Before it writes a thing, it looks at the resources you already have so the new one fits. Then it writes the files — fxmanifest, Lua, SQL, menus — straight into your server folder. No copy-paste, no clipboard, no hunting for where files go.",
  },
  {
    n: "03",
    title: "It checks itself, then you play",
    detail:
      "Every file it writes gets checked for errors before it calls the job done, and it won't finish without a proper manifest. Refresh the resource and it's live in your city.",
  },
];

const pillars = [
  { icon: MonitorDown, label: "A real Windows app" },
  { icon: FolderInput, label: "Writes straight to your server" },
  { icon: ScanSearch, label: "Reads your server first" },
  { icon: BadgeCheck, label: "Checks the code before it's done" },
];

export function HowItWorks() {
  return (
    <section className="border-b border-border/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center reveal">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            How it actually works
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            It builds straight into your server
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            myRP.build is a desktop app that reads your server, writes a complete
            resource into it, and checks that it runs — so you go from a sentence
            to something playable in seconds.
          </p>
        </div>

        <ol className="grid gap-5 lg:grid-cols-3">
          {steps.map((s) => (
            <li
              key={s.n}
              className="reveal relative rounded-xl border border-border/70 bg-surface/40 p-6"
            >
              <span className="font-mono text-2xl font-bold text-primary/70 [text-shadow:0_0_24px_color-mix(in_oklch,var(--primary)_45%,transparent)]">
                {s.n}
              </span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.detail}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="reveal flex items-center gap-3 rounded-lg border border-border/60 bg-surface/30 px-4 py-3"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Icon className="size-4.5" />
              </span>
              <span className="text-sm font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
