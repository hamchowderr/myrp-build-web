import { describe, it, expect } from "vitest";

import { plans } from "@/data/plans";
import { features } from "@/data/features";
import { oxModules } from "@/data/ox-modules";
import { examples } from "@/data/examples";

// These guard the source-derived data layer: if the generator or the app source
// drifts in a breaking way, these fail loudly. Values asserted here are the
// app's real values (plan_limit RPC + SubscriptionSection TIERS).

describe("plans (derived from the app)", () => {
  it("has the four tiers in order", () => {
    expect(plans.map((p) => p.id)).toEqual(["free", "starter", "pro", "studio"]);
  });

  it("uses the app's real monthly generation caps", () => {
    const byId = Object.fromEntries(plans.map((p) => [p.id, p.monthlyGenerations]));
    expect(byId).toMatchObject({ free: 10, starter: 100, pro: 500, studio: 2500 });
  });

  it("uses the app's real prices (not the PRD draft numbers)", () => {
    const byId = Object.fromEntries(plans.map((p) => [p.id, p.price]));
    expect(byId.free).toBe("Free");
    expect(byId.starter).toBe("$15/mo");
    expect(byId.pro).toBe("$25/mo");
    expect(byId.studio).toBe("$60/mo");
  });

  it("features exactly one tier (Pro)", () => {
    const featured = plans.filter((p) => p.featured);
    expect(featured).toHaveLength(1);
    expect(featured[0].id).toBe("pro");
  });

  it("gensLabel agrees with the numeric cap", () => {
    for (const p of plans) {
      const n = Number((p.gensLabel.match(/[\d,]+/)?.[0] ?? "").replace(/,/g, ""));
      expect(n).toBe(p.monthlyGenerations);
    }
  });
});

describe("features", () => {
  it("has multiple non-empty capability entries", () => {
    expect(features.length).toBeGreaterThanOrEqual(5);
    for (const f of features) {
      expect(f.title.trim().length).toBeGreaterThan(0);
      expect(f.detail.trim().length).toBeGreaterThan(0);
    }
  });
});

describe("ox modules", () => {
  it("covers the ox_overextended stack", () => {
    const ids = oxModules.map((m) => m.id);
    expect(ids).toContain("ox_core");
    expect(ids).toContain("ox_lib");
    expect(ids).toContain("ox_inventory");
    expect(ids).toContain("ox_target");
    expect(ids).toContain("oxmysql");
  });
});

describe("examples", () => {
  it("has several examples with unique slugs and real prompts", () => {
    expect(examples.length).toBeGreaterThanOrEqual(8);
    const slugs = examples.map((e) => e.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const e of examples) {
      expect(e.prompt.trim().length).toBeGreaterThan(0);
      expect(e.description.trim().length).toBeGreaterThan(0);
    }
  });
});
