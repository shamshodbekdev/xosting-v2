import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing, type Locale } from "./i18n/routing";
import { SHARED_LANG_COOKIE } from "./lib/site";

const intl = createMiddleware(routing);

/**
 * Uzbek is the default at "/", and the browser language is never guessed. A language the visitor
 * chose (here, in the dashboard or on the sign-in page: the shared xosting-lang cookie) is kept:
 * an unprefixed address sends them to the same page in that language. Crawlers carry no cookie.
 */
export default function proxy(request: NextRequest) {
  const chosen = request.cookies.get(SHARED_LANG_COOKIE)?.value as Locale | undefined;
  const { pathname } = request.nextUrl;
  const prefixed = routing.locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (chosen && chosen !== routing.defaultLocale && routing.locales.includes(chosen) && !prefixed) {
    const url = request.nextUrl.clone();
    url.pathname = `/${chosen}${pathname === "/" ? "" : pathname}`;
    const response = NextResponse.redirect(url, 307);
    response.headers.set("Vary", "Cookie");
    return response;
  }
  return intl(request);
}

export const config = {
  // Skip API routes, Next internals and static files (anything with a dot)
  matcher: "/((?!api|trpc|_next|_vercel|.*/opengraph-image|.*\\..*).*)",
};
