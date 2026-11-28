import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// modlio.corsw.com serves the full site. Every other host that reaches this
// project arrives through the *.corsw.com wildcard, and gets the showcase.
const FULL_SITE_HOSTS = new Set(["modlio.corsw.com", "localhost:3000"]);

export function proxy(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").toLowerCase();
  const isWildcard =
    host.endsWith(".corsw.com") && !FULL_SITE_HOSTS.has(host) && host !== "corsw.com";

  if (isWildcard && req.nextUrl.pathname === "/") {
    return NextResponse.rewrite(new URL("/showcase", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|brand).*)"],
};
