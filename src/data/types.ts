// Types for the source-derived content data layer.
// The data files in this folder (plans/features/ox-modules/examples) are
// GENERATED from the myrp-build desktop app source by scripts/generate-content.mjs.
// Edit this file to change the shape; never hand-edit the generated *.ts data.

export interface Plan {
  /** machine key — matches the app's plan_limit RPC keys */
  id: "free" | "starter" | "pro" | "studio";
  /** display label, from the app's PLAN_LABEL map */
  name: string;
  /** display price, from the app's SubscriptionSection TIERS ("Free" for free) */
  price: string;
  /** monthly generation cap, from the app's plan_limit() RPC */
  monthlyGenerations: number;
  /** the app's own one-line gens label, e.g. "100 generations" */
  gensLabel: string;
  /** whether this is the highlighted tier on the pricing table */
  featured: boolean;
}

export interface Feature {
  /** short noun-phrase title derived from the system-prompt expertise line */
  title: string;
  /** the full capability statement, verbatim from the FiveM system prompt */
  detail: string;
}

export interface OxModule {
  /** resource name, e.g. "ox_core" */
  id: string;
  /** what myRP.build uses it for, from the system prompt's ox-ecosystem line */
  role: string;
}

export interface Example {
  /** skill slug, e.g. "carwash" */
  slug: string;
  /** human title derived from the slug */
  title: string;
  /** a natural-language prompt a user might type to build this */
  prompt: string;
  /** what the app builds, from the skill's frontmatter description */
  description: string;
}

export interface ContentMeta {
  generatedAt: string;
  appRepo: string;
  sources: string[];
}
