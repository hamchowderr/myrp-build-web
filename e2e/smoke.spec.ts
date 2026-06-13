import { test, expect } from "@playwright/test";
import { siteConfig } from "../src/lib/site";

// Smoke coverage of the conversion funnel and key routes. No backend/AI surface
// exists on this static site, so there is no Supertest/AIMock tier — these E2E
// checks verify the pages render and the download/audience funnel is wired.

test("landing renders the value prop and a download CTA", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  // at least one download affordance points at the installer
  const downloads = page.getByRole("link", { name: /download/i });
  await expect(downloads.first()).toBeVisible();
});

test("pricing shows the source-derived tiers, no checkout", async ({ page }) => {
  await page.goto("/pricing");
  await expect(page.getByText("$15/mo")).toBeVisible();
  await expect(page.getByText("$25/mo")).toBeVisible();
  await expect(page.getByText("$60/mo")).toBeVisible();
  // Each plan has a CTA, never an in-browser checkout (subscribe happens in the
  // app). While the pre-launch coming-soon gate is on, those CTAs are disabled
  // "Coming soon" buttons; after launch they become "Get <plan>" download
  // links. Assert whichever matches the current gate state.
  const cta = siteConfig.comingSoon
    ? page.getByRole("button", { name: /coming soon/i })
    : page.getByRole("link", { name: /get pro/i });
  await expect(cta.first()).toBeVisible();
});

test("download page loads", async ({ page }) => {
  await page.goto("/download");
  await expect(
    page.getByRole("heading", { name: /download myrp\.build/i })
  ).toBeVisible();
});

test("docs and blog are reachable", async ({ page }) => {
  await page.goto("/docs");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  await page.goto("/blog");
  await expect(page.getByRole("link", { name: /carwash/i })).toBeVisible();
});

test("footer exposes the newsletter capture", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByPlaceholder(/you@server/i).first()
  ).toBeVisible();
});

test("legal pages render", async ({ page }) => {
  await page.goto("/privacy");
  await expect(
    page.getByRole("heading", { level: 1, name: /privacy/i })
  ).toBeVisible();
  await page.goto("/terms");
  await expect(
    page.getByRole("heading", { level: 1, name: /terms of service/i })
  ).toBeVisible();
});

test("SEO endpoints respond", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBeTruthy();
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain("/pricing");
});
