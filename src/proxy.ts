import { NextResponse, type NextRequest } from "next/server";
import { hasLocale, LOCALE_COOKIE } from "@/lib/i18n";

/**
 * Sends URLs without a language to one that has it: the visitor's own earlier
 * choice first, then the browser's languages, then English.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (hasLocale(pathname.split("/")[1])) return;

  const chosen = request.cookies.get(LOCALE_COOKIE)?.value ?? "";
  const preferred = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((entry) => entry.trim().slice(0, 2).toLowerCase())
    .find(hasLocale);

  const lang = hasLocale(chosen) ? chosen : (preferred ?? "en");
  const url = request.nextUrl.clone();
  url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!_next|.*\\..*).*)"] };
