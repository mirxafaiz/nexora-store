import { Montserrat, Orbitron } from "next/font/google";
import "./globals.css";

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
  title: {
    default: "NEXORA | Modern Technology. Smarter Living.",
    template: "%s | NEXORA", // other pages show e.g. "Shop | NEXORA"
  },
  description:
    "Shop audio devices, smart wearables, chargers, gaming gear, computer accessories and smart home gadgets at NEXORA.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${orbitron.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white font-sans text-ink">
        {children}
      </body>
    </html>
  );
}
