export const SITE = {
  name: "xosting.net",
  url: "https://xosting.net",
  authUrl: "https://auth.xosting.net",
  registerUrl: "https://auth.xosting.net/register",
  /** API gateway: live chat and domain availability */
  apiUrl: (process.env.NEXT_PUBLIC_API_URL || "https://api.xosting.net").replace(/\/+$/, ""),
  /** Customer dashboard (orders are placed there after signing up) */
  myUrl: "https://my.xosting.net",
  /** Guides: answers without signing in */
  docsUrl: "https://docs.xosting.net",
  email: "info@xosting.net",
  phone: "+998945094909",
  phoneDisplay: "+998 94 509 49 09",
  support: { handle: "@xosting_support", url: "https://t.me/xosting_support" },
  group: { handle: "@xosting_net", url: "https://t.me/xosting_net" },
  /** Hostname of the ISPmanager 6 control panel shown in the hero */
  panelHost: "isp.xosting.net",
} as const;

const DASHBOARD_PREFIX: Record<string, string> = { uz: "", "uz-cyrl": "/uz-cyrl", ru: "/ru", en: "/en" };

/**
 * Link to auth.xosting.net (sign in or sign up) in the visitor's language: auth reads `lang`,
 * and after signing in sends the customer to `next` (my.xosting.net is on its allow-list).
 */
export function authLink(locale: string, page: "login" | "register" = "login", next?: string): string {
  const url = new URL(page === "register" ? SITE.registerUrl : `${SITE.authUrl}/`);
  if (next) url.searchParams.set("next", next);
  url.searchParams.set("lang", locale);
  return url.toString();
}

/** Sign-up link that lands on the order page with the choice already made */
export function orderUrl(
  locale: string,
  { plan = "business", cycle = "monthly", domain }: { plan?: string; cycle?: "monthly" | "yearly"; domain?: string } = {},
): string {
  const checkout = new URL(`${SITE.myUrl}${DASHBOARD_PREFIX[locale] ?? ""}/dashboard/plans/checkout`);
  checkout.searchParams.set("plan", plan);
  checkout.searchParams.set("cycle", cycle);
  if (domain) checkout.searchParams.set("domain", domain);
  return authLink(locale, "register", checkout.toString());
}

/** Cookie shared by every *.xosting.net site, so the chosen language follows the visitor */
export const SHARED_LANG_COOKIE = "xosting-lang";

export function rememberLanguage(locale: string) {
  const domain = window.location.hostname.endsWith("xosting.net") ? "; domain=.xosting.net" : "";
  document.cookie = `${SHARED_LANG_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax${domain}${window.location.protocol === "https:" ? "; secure" : ""}`;
}
