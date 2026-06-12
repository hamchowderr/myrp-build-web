import { NextResponse } from "next/server";

/**
 * Keep non-production deployments out of search. Production (myrp.build) stays
 * fully indexable; Vercel preview URLs — and any other host serving identical
 * HTML — get an X-Robots-Tag: noindex so they can't compete with the canonical
 * site or leak unfinished work into the index.
 */
export function middleware() {
  const res = NextResponse.next();
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return res;
}

export const config = {
  // Pages only — skip Next internals and static assets.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
