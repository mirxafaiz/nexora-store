import { unsplash } from "@/lib/images";

// Slides for the home page hero banner (used in Step 4).
// Dark-background photos, so they sit well on the black glow panel.
export const heroSlides = [
  {
    eyebrow: "Wireless Headphone",
    title: "Save Rs 10,000 on studio sound.",
    text: "Auralyn Studio ANC: 30 hours of quiet, wherever you go.",
    cta: { label: "Explore Now", href: "/product/auralyn-studio-anc-wireless-headphones" },
    image: { url: unsplash("1624978960894-bed9218acd39", 1400), alt: "Black wireless headphones with orange accents on a dark background" },
  },
  {
    eyebrow: "Gaming Week",
    title: "Level up your setup.",
    text: "Mice, keyboards, headsets and controllers from Nyxon.",
    cta: { label: "Shop Gaming", href: "/category/gaming-gear" },
    image: { url: unsplash("1612287230202-1ff1d85d1bdf", 1400), alt: "Game controller lit by cyan and magenta light" },
  },
  {
    eyebrow: "Smart Wearables",
    title: "Your health, on your wrist.",
    text: "Track steps, sleep and workouts with Vexa and Pulso.",
    cta: { label: "Shop Wearables", href: "/category/smart-wearables" },
    image: { url: unsplash("1690016424217-03f4d9427a6a", 1400), alt: "Fitness smartwatch showing activity rings" },
  },
];
