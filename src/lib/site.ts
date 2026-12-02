export const SITE = {
  name: "xosting.net",
  url: "https://xosting.net",
  authUrl: "https://auth.xosting.net",
  registerUrl: "https://auth.xosting.net/register",
  /** API gateway: live chat and domain availability */
  apiUrl: (process.env.NEXT_PUBLIC_API_URL || "https://api.xosting.net").replace(/\/+$/, ""),
  /** Customer dashboard (orders are placed there after signing up) */
  myUrl: "https://my.xosting.net",
  email: "info@xosting.net",
  phone: "+998945094909",
  phoneDisplay: "+998 94 509 49 09",
  support: { handle: "@xosting_support", url: "https://t.me/xosting_support" },
  group: { handle: "@xosting_net", url: "https://t.me/xosting_net" },
  /** Hostname of the ISPmanager 6 control panel shown in the hero */
  panelHost: "isp.xosting.net",
  /**
   * Optional real screenshot of isp.xosting.net. Drop the file in /public and set e.g.
   * { src: "/ispmanager-dashboard.webp", width: 1920, height: 1080 } — the hero then shows
   * the image instead of the built-in ISPmanager 6 replica.
   */
  panelScreenshot: null as { src: string; width: number; height: number } | null,
} as const;

const DASHBOARD_PREFIX: Record<string, string> = { uz: "", "uz-cyrl": "/uz-cyrl", ru: "/ru", en: "/en" };

/**
 * Sign-up link that lands on the order page with the choice already made: auth.xosting.net
 * sends the new customer to `next` (my.xosting.net is on its allow-list).
 */
export function orderUrl(
  locale: string,
  { plan = "business", cycle = "monthly", domain }: { plan?: string; cycle?: "monthly" | "yearly"; domain?: string } = {},
): string {
  const checkout = new URL(`${SITE.myUrl}${DASHBOARD_PREFIX[locale] ?? ""}/dashboard/plans/checkout`);
  checkout.searchParams.set("plan", plan);
  checkout.searchParams.set("cycle", cycle);
  if (domain) checkout.searchParams.set("domain", domain);
  return `${SITE.registerUrl}?next=${encodeURIComponent(checkout.toString())}`;
}
