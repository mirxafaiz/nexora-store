import { Montserrat, Orbitron } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Providers from "@/context/Providers";
import CartToast from "@/components/cart/CartToast";
import { OPEN_GRAPH_DEFAULTS, SITE_URL } from "@/lib/site";

// Body font: used for almost all text (headings, paragraphs, buttons).
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

// Display font: used only for the logo, hero headlines and big promo numbers.
const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  // Full site address, so link previews and the sitemap use absolute links.
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NEXORA | Online Gadget Store in Pakistan",
    template: "%s | NEXORA", // other pages show e.g. "Shop | NEXORA"
  },
  description:
    "NEXORA is an online gadget store in Pakistan for headphones, smartwatches, power banks, gaming gear and smart home devices, with Cash on Delivery.",
  // What WhatsApp, LinkedIn etc. show when someone shares a link.
  openGraph: OPEN_GRAPH_DEFAULTS,
  // Large picture preview on X/Twitter. The image itself is app/opengraph-image.png.
  twitter: { card: "summary_large_image" },
  verification: { google: "Gh0Qm9cO4aSQdY0dr0lPOaj0SlzI34wBwrY9m2Rc1wM" },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${orbitron.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white font-sans text-ink">
        {/* Hidden link that keyboard users can use to jump past the menu */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        {/* Providers: makes the cart and wishlist available on every page */}
        <Providers>
          <TopBar />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <CartToast />
        </Providers>
      </body>
    </html>
  );
}
