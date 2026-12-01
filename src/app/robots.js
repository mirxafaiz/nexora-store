import { SITE_URL } from "@/lib/site";

// Creates /robots.txt: tells search engines what to skip, and where the sitemap is.
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Private or personal pages: nothing useful for Google there.
      disallow: ["/admin", "/account", "/checkout", "/cart", "/wishlist", "/reset-password"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
