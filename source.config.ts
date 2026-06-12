import { defineDocs, defineConfig } from "fumadocs-mdx/config";

// Docs content (content/docs) — has a page tree via meta.json.
export const docs = defineDocs({
  dir: "content/docs",
});

// Blog posts (content/blog) — flat collection, rendered by app/blog/[slug].
export const blog = defineDocs({
  dir: "content/blog",
});

export default defineConfig();
