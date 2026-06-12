/**
 * Docs sidebar navigation. The order here is the intended reading order
 * (Overview → Installation → first build → server wiring → troubleshooting).
 */
export type DocLink = {
  title: string;
  href: string;
};

export const docsNav: DocLink[] = [
  { title: "Overview", href: "/docs" },
  { title: "Installation", href: "/docs/installation" },
  { title: "First Generation", href: "/docs/first-generation" },
  { title: "Pointing at Your Server", href: "/docs/your-server" },
  { title: "Troubleshooting", href: "/docs/troubleshooting" },
];
