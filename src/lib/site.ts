export const SITE = {
  name: "xosting.net",
  url: "https://xosting.net",
  authUrl: "https://auth.xosting.net",
  registerUrl: "https://auth.xosting.net/register",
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
