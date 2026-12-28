import { NextResponse, type NextRequest } from "next/server";
import { hasLocale } from "@/lib/i18n";

/** Sends URLs without a language to /vi or /en based on the browser. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (hasLocale(pathname.split("/")[1])) return;

  const preferred = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((entry) => entry.trim().slice(0, 2).toLowerCase())
    .find(hasLocale);

  const url = request.nextUrl.clone();
  url.pathname = `/${preferred ?? "en"}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!_next|.*\\..*).*)"] };
