import { unsplash } from "@/lib/images";

// The 6 NEXORA product categories (see docs/PROJECT_REQUIREMENTS.md).
// Each image is a verified Unsplash photo of a product from that category.
export const categories = [
  {
    name: "Audio Devices",
    slug: "audio-devices",
    description: "Headphones, earbuds and speakers",
    image: { url: unsplash("1505740420928-5e560c06d30e", 800), alt: "Black wireless headphones on a yellow background" },
  },
  {
    name: "Smart Wearables",
    slug: "smart-wearables",
    description: "Smartwatches and fitness bands",
    image: { url: unsplash("1660844817855-3ecc7ef21f12", 800), alt: "Smartwatch with a light green strap" },
  },
  {
    name: "Charging & Power",
    slug: "charging-power",
    description: "Power banks, chargers and cables",
    image: { url: unsplash("1706275399494-fb26bbc5da63", 800), alt: "Silver aluminium power bank" },
  },
  {
    name: "Gaming Gear",
    slug: "gaming-gear",
    description: "Mice, keyboards, headsets and controllers",
    image: { url: unsplash("1768166206522-dfffc0783b0c", 800), alt: "White wireless game controller on black" },
  },
  {
    name: "Computer Accessories",
    slug: "computer-accessories",
    description: "Work-desk essentials",
    image: { url: unsplash("1527864550417-7fd91fc51a46", 800), alt: "Grey wireless computer mouse" },
  },
  {
    name: "Smart Home",
    slug: "smart-home",
    description: "Speakers, cameras, lights and climate",
    image: { url: unsplash("1712294252418-680891540aa8", 800), alt: "Smart LED bulb glowing pink and orange" },
  },
];
