import * as React from "react";

/**
 * Emits a JSON-LD structured-data block into the static HTML so search and AI
 * crawlers read it directly. Server component — no client JS. Pass one schema
 * object, or an array of nodes to emit several in a single script.
 */
export function JsonLd({
  data,
}: {
  data: Record<string, unknown> | Record<string, unknown>[];
}) {
  return (
    <script
      type="application/ld+json"
      // No user input flows in here — this is the documented Next.js pattern.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
