import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

import { cn } from "@/lib/utils";
import { siteConfig, mainNav } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

describe("cn", () => {
  it("merges and dedupes conflicting tailwind classes", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
    expect(cn("text-sm", false && "hidden", "font-bold")).toBe("text-sm font-bold");
  });
});

describe("siteConfig", () => {
  it("has the core fields", () => {
    expect(siteConfig.name).toBe("myRP.build");
    expect(siteConfig.url).toMatch(/^https:\/\//);
    expect(siteConfig.downloadUrl).toMatch(/^https:\/\//);
  });
  it("main nav points at real routes", () => {
    const hrefs = mainNav.map((n) => n.href);
    // One-pager: pricing is an on-page anchor; Download is the header button.
    expect(hrefs).toContain("/#demo");
    expect(hrefs).toContain("/#pricing");
    expect(hrefs).toContain("/docs");
  });
});

describe("ui primitives", () => {
  it("renders a Button with its label", () => {
    render(<Button>Download</Button>);
    expect(screen.getByRole("button", { name: "Download" })).toBeInTheDocument();
  });
  it("renders a Badge", () => {
    render(<Badge>Popular</Badge>);
    expect(screen.getByText("Popular")).toBeInTheDocument();
  });
});
