// The website's own address, used for the sitemap and link previews.
// On Vercel, VERCEL_PROJECT_PRODUCTION_URL is set automatically (e.g. "nexora.vercel.app").
// You can also set NEXT_PUBLIC_SITE_URL yourself, e.g. when using your own domain.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const SITE_NAME = "NEXORA";

export const OPEN_GRAPH_DEFAULTS = {
  siteName: SITE_NAME,
  type: "website",
  locale: "en_PK",
};

export const NOINDEX = { index: false, follow: true };
