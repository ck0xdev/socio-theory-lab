import { NextResponse, type NextRequest } from "next/server";
import { isCountryCode, resolveCountryFromIso } from "@/lib/countries";

const GEO_HEADERS = [
  "x-vercel-ip-country",
  "cf-ipcountry",
  "cloudfront-viewer-country",
  "x-country-code",
] as const;

export function proxy(request: NextRequest) {
  try {
    const queryOverride = request.nextUrl.searchParams.get("country");
    if (queryOverride && isCountryCode(queryOverride)) {
      const targetUrl = new URL(`/${queryOverride.toLowerCase()}`, request.nextUrl.origin);
      const nextParams = new URLSearchParams(request.nextUrl.search);
      nextParams.delete("country");
      const queryString = nextParams.toString();
      if (queryString) targetUrl.search = `?${queryString}`;
      return NextResponse.redirect(targetUrl);
    }

    for (const headerName of GEO_HEADERS) {
      const headerValue = request.headers.get(headerName);
      if (headerValue && headerValue.trim().toUpperCase() !== "XX") {
        const country = resolveCountryFromIso(headerValue);
        const targetUrl = new URL(`/${country}`, request.nextUrl.origin);
        targetUrl.search = request.nextUrl.search;
        return NextResponse.redirect(targetUrl);
      }
    }
  } catch {
    return NextResponse.next();
  }

  // No CDN geo header (e.g. localhost): fall back to client timezone redirect.
  return NextResponse.next();
}

export const config = {
  matcher: "/",
};
