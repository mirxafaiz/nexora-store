import { unsplash } from "@/lib/images";

// 30 NEXORA demo products (see docs/PROJECT_REQUIREMENTS.md, section 6).
// Field names match the database plan in docs/DATABASE_SCHEMA.md
// (written camelCase here, e.g. discountPrice = discount_price).
// Prices are whole rupees. discountPrice: null means "no discount".
// Every photo was checked to load and to match its product.

export const products = [
  {
    id: "p01",
    slug: "auralyn-studio-anc-wireless-headphones",
    name: "Studio ANC Wireless Headphones",
    brand: "auralyn",
    category: "audio-devices",
    shortDescription: "Premium noise cancelling headphones with 30-hour battery life.",
    description: "The Auralyn Studio ANC blocks out traffic, chatter and engine noise so you can focus on your music. Soft memory-foam ear cushions keep long listening sessions comfortable, and fast charging gives you 3 hours of play from a 10-minute charge.",
    highlights: [
      "Adaptive active noise cancelling",
      "Up to 30 hours of battery life",
      "10-minute charge = 3 hours of playback",
      "Multipoint pairing with two devices"
    ],
    specs: {
      Type: "Over-ear, wireless",
      "Noise cancelling": "Adaptive ANC",
      Battery: "Up to 30 hours",
      Charging: "USB-C, fast charge",
      Bluetooth: "5.3, multipoint",
      Weight: "250 g"
    },
    price: 109999,
    discountPrice: 99999,
    stockQuantity: 14,
    rating: 4.8,
    reviewCount: 412,
    isFeatured: true,
    createdAt: "2026-10-02",
    images: [
      { url: unsplash("1624978960894-bed9218acd39"), alt: "Black wireless headphones with orange accents on a dark background" },
    ],
  },
  {
    id: "p02",
    slug: "sonavo-beat-on-ear-wireless-headphones",
    name: "Beat On-Ear Wireless Headphones",
    brand: "sonavo",
    category: "audio-devices",
    shortDescription: "Lightweight wireless headphones with punchy bass for everyday listening.",
    description: "Sonavo Beat is built for daily commutes and study sessions. The foldable design slips into any bag, and the bass-boost tuning makes every track feel full without needing extra volume.",
    highlights: [
      "Deep bass tuning",
      "Up to 40 hours of playback",
      "Foldable, travel-friendly design",
      "Built-in mic for calls"
    ],
    specs: {
      Type: "On-ear, wireless",
      Battery: "Up to 40 hours",
      Charging: "USB-C",
      Bluetooth: "5.3",
      Weight: "160 g"
    },
    price: 14999,
    discountPrice: 12499,
    stockQuantity: 40,
    rating: 4.5,
    reviewCount: 236,
    isFeatured: false,
    createdAt: "2026-06-14",
    images: [
      { url: unsplash("1505740420928-5e560c06d30e"), alt: "Black wireless headphones on a yellow background" },
    ],
  },
  {
    id: "p03",
    slug: "sonavo-buds-lite-true-wireless-earbuds",
    name: "Buds Lite True Wireless Earbuds",
    brand: "sonavo",
    category: "audio-devices",
    shortDescription: "Compact true wireless earbuds with a pocket-size charging case.",
    description: "Sonavo Buds Lite gives you clear sound and easy touch controls at a friendly price. The charging case adds extra battery so you can listen all day, and the sweat-resistant design is ready for the gym.",
    highlights: [
      "Touch controls on each earbud",
      "Up to 24 hours with the case",
      "IPX4 sweat resistance",
      "Low-latency game mode"
    ],
    specs: {
      Type: "True wireless earbuds",
      Battery: "6 h (24 h with case)",
      "Water resistance": "IPX4",
      Bluetooth: "5.3",
      Charging: "USB-C"
    },
    price: 6499,
    discountPrice: 5499,
    stockQuantity: 65,
    rating: 4.3,
    reviewCount: 518,
    isFeatured: false,
    createdAt: "2026-05-03",
    images: [
      { url: unsplash("1640901821270-6e9c47fbdc07"), alt: "Black wireless earbuds in an open charging case" },
    ],
  },
  {
    id: "p04",
    slug: "auralyn-boom-portable-bluetooth-speaker",
    name: "Boom Portable Bluetooth Speaker",
    brand: "auralyn",
    category: "audio-devices",
    shortDescription: "Room-filling 360° sound in a water-resistant portable speaker.",
    description: "The Auralyn Boom fills a room or a rooftop with rich, clear 360° sound. It is waterproof and dustproof, so it can go to the beach, the park or the kitchen, and it plays for up to 16 hours on a single charge.",
    highlights: [
      "360° room-filling sound",
      "IP67 waterproof and dustproof",
      "Up to 16 hours of playtime",
      "Pair two speakers for stereo"
    ],
    specs: {
      Output: "30 W",
      Battery: "Up to 16 hours",
      "Water resistance": "IP67",
      Bluetooth: "5.3",
      Weight: "540 g"
    },
    price: 39999,
    discountPrice: null,
    stockQuantity: 22,
    rating: 4.7,
    reviewCount: 301,
    isFeatured: true,
    createdAt: "2026-09-18",
    images: [
      { url: unsplash("1507878566509-a0dbe19677a5"), alt: "Black and grey portable Bluetooth speaker" },
    ],
  },
  {
    id: "p05",
    slug: "sonavo-quiet-30-anc-over-ear-headphones",
    name: "Quiet 30 ANC Over-Ear Headphones",
    brand: "sonavo",
    category: "audio-devices",
    shortDescription: "Affordable active noise cancelling headphones with 50-hour battery.",
    description: "Sonavo Quiet 30 brings real noise cancelling to a budget-friendly price. Switch between ANC and transparency mode with one button, and enjoy up to 50 hours of music between charges.",
    highlights: [
      "Hybrid active noise cancelling",
      "Transparency mode",
      "Up to 50 hours of battery",
      "Soft protein-leather cushions"
    ],
    specs: {
      Type: "Over-ear, wireless",
      "Noise cancelling": "Hybrid ANC",
      Battery: "Up to 50 hours",
      Bluetooth: "5.2",
      Weight: "260 g"
    },
    price: 22999,
    discountPrice: 19999,
    stockQuantity: 3,
    rating: 4.6,
    reviewCount: 189,
    isFeatured: false,
    createdAt: "2026-04-21",
    images: [
      { url: unsplash("1487215078519-e21cc028cb29"), alt: "Silver and black over-ear headphones on a dark surface" },
    ],
  },
  {
    id: "p06",
    slug: "vexa-watch-pro-44mm-smartwatch",
    name: "Watch Pro 44mm Smartwatch",
    brand: "vexa",
    category: "smart-wearables",
    shortDescription: "Premium smartwatch with always-on display, GPS and health tracking.",
    description: "Vexa Watch Pro keeps calls, messages, workouts and health data on your wrist. The bright always-on display is easy to read outdoors, and built-in GPS tracks runs without your phone.",
    highlights: [
      "Bright always-on AMOLED display",
      "Heart rate, SpO2 and sleep tracking",
      "Built-in GPS",
      "Water resistant to 50 m"
    ],
    specs: {
      Display: "1.9\" AMOLED, always-on",
      "Case size": "44 mm",
      Battery: "Up to 2 days",
      "Water resistance": "5 ATM",
      Sensors: "Heart rate, SpO2, GPS"
    },
    price: 89999,
    discountPrice: null,
    stockQuantity: 9,
    rating: 4.7,
    reviewCount: 264,
    isFeatured: false,
    createdAt: "2026-08-27",
    images: [
      { url: unsplash("1579586337278-3befd40fd17a"), alt: "Smartwatch with a colourful app screen and dark woven band" },
    ],
  },
  {
    id: "p07",
    slug: "vexa-watch-active-40mm-smartwatch",
    name: "Watch Active 40mm Smartwatch",
    brand: "vexa",
    category: "smart-wearables",
    shortDescription: "Slim, lightweight smartwatch for fitness and everyday style.",
    description: "Vexa Watch Active is light enough to wear all day and night. It tracks over 90 workout types, reminds you to move, and shows your notifications at a glance.",
    highlights: [
      "90+ workout modes",
      "24/7 heart rate and sleep tracking",
      "Up to 3 days of battery",
      "Swappable quick-release straps"
    ],
    specs: {
      Display: "1.6\" AMOLED",
      "Case size": "40 mm",
      Battery: "Up to 3 days",
      "Water resistance": "5 ATM",
      Weight: "26 g"
    },
    price: 74999,
    discountPrice: 67999,
    stockQuantity: 12,
    rating: 4.6,
    reviewCount: 175,
    isFeatured: true,
    createdAt: "2026-10-20",
    images: [
      { url: unsplash("1660844817855-3ecc7ef21f12"), alt: "Smartwatch with a light green strap showing the time" },
    ],
  },
  {
    id: "p08",
    slug: "pulso-band-8-fitness-tracker",
    name: "Band 8 Fitness Tracker",
    brand: "pulso",
    category: "smart-wearables",
    shortDescription: "Everyday fitness band with 16-day battery life.",
    description: "Pulso Band 8 tracks steps, heart rate, sleep and stress without getting in your way. Its battery lasts up to 16 days, so you can forget about charging and focus on your goals.",
    highlights: [
      "Up to 16 days of battery",
      "Heart rate and sleep tracking",
      "150+ sport modes",
      "Water resistant to 50 m"
    ],
    specs: {
      Display: "1.6\" AMOLED",
      Battery: "Up to 16 days",
      "Water resistance": "5 ATM",
      Weight: "27 g (with strap)"
    },
    price: 11999,
    discountPrice: 9999,
    stockQuantity: 80,
    rating: 4.4,
    reviewCount: 640,
    isFeatured: false,
    createdAt: "2026-03-11",
    images: [
      { url: unsplash("1576243345690-4e4b79b63288"), alt: "Black fitness tracker band with a lit display" },
    ],
  },
  {
    id: "p09",
    slug: "pulso-trek-gps-sports-watch",
    name: "Trek GPS Sports Watch",
    brand: "pulso",
    category: "smart-wearables",
    shortDescription: "Rugged GPS sports watch for running, hiking and training.",
    description: "Pulso Trek is made for outdoor training. Accurate dual-band GPS tracks your route, and the tough case handles rain, mud and long trails with up to 14 days of battery.",
    highlights: [
      "Dual-band GPS for accurate routes",
      "Up to 14 days of battery",
      "Training load and recovery insights",
      "Tough, scratch-resistant glass"
    ],
    specs: {
      Display: "1.75\" AMOLED",
      GPS: "Dual-band",
      Battery: "Up to 14 days",
      "Water resistance": "5 ATM"
    },
    price: 44999,
    discountPrice: null,
    stockQuantity: 17,
    rating: 4.5,
    reviewCount: 122,
    isFeatured: false,
    createdAt: "2026-07-08",
    images: [
      { url: unsplash("1690016424217-03f4d9427a6a"), alt: "Fitness smartwatch showing activity rings on a wrist" },
    ],
  },
  {
    id: "p10",
    slug: "pulso-fit-lite-smart-watch",
    name: "Fit Lite Smart Watch",
    brand: "pulso",
    category: "smart-wearables",
    shortDescription: "Budget-friendly smartwatch with calls and health tracking.",
    description: "Pulso Fit Lite brings the essentials at an easy price: Bluetooth calling, step and heart rate tracking, and dozens of watch faces to match your style.",
    highlights: [
      "Bluetooth calling",
      "Heart rate and step tracking",
      "100+ watch faces",
      "Up to 7 days of battery"
    ],
    specs: {
      Display: "1.83\" IPS",
      Battery: "Up to 7 days",
      "Water resistance": "IP68",
      Calling: "Bluetooth"
    },
    price: 8999,
    discountPrice: 7499,
    stockQuantity: 0,
    rating: 4.2,
    reviewCount: 96,
    isFeatured: false,
    createdAt: "2026-02-16",
    images: [
      { url: unsplash("1624096104992-9b4fa3a279dd"), alt: "Black smartwatch with app icons on a white background" },
    ],
  },
  {
    id: "p11",
    slug: "voltrix-powercore-24000mah-140w-power-bank",
    name: "PowerCore 24,000mAh 140W Power Bank",
    brand: "voltrix",
    category: "charging-power",
    shortDescription: "High-capacity 140W power bank that can charge a laptop.",
    description: "Voltrix PowerCore has enough power to charge a laptop, a phone and earbuds at the same time. Its 24,000mAh capacity covers long trips, and 140W output charges a laptop almost as fast as the wall charger.",
    highlights: [
      "140W total output, laptop-ready",
      "24,000mAh capacity",
      "Charge 3 devices at once",
      "Smart display shows battery %"
    ],
    specs: {
      Capacity: "24,000mAh",
      "Max output": "140 W",
      Ports: "2× USB-C, 1× USB-A",
      Weight: "630 g"
    },
    price: 34999,
    discountPrice: 31999,
    stockQuantity: 25,
    rating: 4.8,
    reviewCount: 210,
    isFeatured: true,
    createdAt: "2026-09-30",
    images: [
      { url: unsplash("1706275399494-fb26bbc5da63"), alt: "Silver aluminium power bank" },
    ],
  },
  {
    id: "p12",
    slug: "voltrix-nano-65w-gan-usb-c-charger",
    name: "Nano 65W GaN USB-C Charger",
    brand: "voltrix",
    category: "charging-power",
    shortDescription: "Compact 65W charger for laptop, tablet and phone.",
    description: "Voltrix Nano uses GaN technology to fit 65W of power into a charger the size of a phone charger. One charger is enough for your laptop, tablet and phone.",
    highlights: [
      "65W fast charging",
      "Small GaN design",
      "Works with laptops, tablets and phones",
      "Overheat protection"
    ],
    specs: {
      "Max output": "65 W",
      Ports: "1× USB-C",
      Technology: "GaN",
      Plug: "Two-pin"
    },
    price: 12999,
    discountPrice: null,
    stockQuantity: 48,
    rating: 4.7,
    reviewCount: 154,
    isFeatured: false,
    createdAt: "2026-05-25",
    images: [
      { url: unsplash("1586254116951-5263e2cdb44c"), alt: "White wall charger on a yellow wall" },
    ],
  },
  {
    id: "p13",
    slug: "corelink-20000mah-22-5w-fast-charge-power-bank",
    name: "20,000mAh 22.5W Fast-Charge Power Bank",
    brand: "corelink",
    category: "charging-power",
    shortDescription: "Reliable 20,000mAh power bank with a 3-in-1 cable included.",
    description: "Corelink's power bank charges a typical phone 4 to 5 times. The included 3-in-1 cable charges almost any phone, so one wire is all you carry.",
    highlights: [
      "20,000mAh capacity",
      "22.5W fast charging",
      "3-in-1 charging cable included",
      "LED battery indicator"
    ],
    specs: {
      Capacity: "20,000mAh",
      "Max output": "22.5 W",
      "Included cable": "3-in-1 (USB-C, Lightning, Micro-USB)",
      Weight: "420 g"
    },
    price: 8999,
    discountPrice: 7999,
    stockQuantity: 60,
    rating: 4.4,
    reviewCount: 287,
    isFeatured: false,
    createdAt: "2026-01-19",
    images: [
      { url: unsplash("1760708825913-65a50b3dc39b"), alt: "White power bank with three charging cables" },
    ],
  },
  {
    id: "p14",
    slug: "voltrix-15w-fast-wireless-charging-pad",
    name: "15W Fast Wireless Charging Pad",
    brand: "voltrix",
    category: "charging-power",
    shortDescription: "Slim wireless charger: just place your phone down to charge.",
    description: "The Voltrix wireless pad charges any Qi-enabled phone or earbuds case without plugging in. A soft light shows charging status, and the non-slip top keeps your phone in place.",
    highlights: [
      "15W fast wireless charging",
      "Works with Qi phones and earbuds",
      "Non-slip surface",
      "Foreign object detection for safety"
    ],
    specs: {
      "Max output": "15 W",
      Standard: "Qi",
      Input: "USB-C",
      Diameter: "10 cm"
    },
    price: 5999,
    discountPrice: 4999,
    stockQuantity: 11,
    rating: 4.6,
    reviewCount: 88,
    isFeatured: false,
    createdAt: "2026-06-02",
    images: [
      { url: unsplash("1591290619618-904f6dd935e3"), alt: "Round white wireless charging pad on a wooden table" },
    ],
  },
  {
    id: "p15",
    slug: "corelink-100w-usb-c-to-usb-c-cable-2m",
    name: "100W USB-C to USB-C Cable 2m",
    brand: "corelink",
    category: "charging-power",
    shortDescription: "Durable USB-C to USB-C cable for 100W fast charging.",
    description: "Corelink's reinforced cable is built to survive daily bending and travel. It supports 100W charging for laptops and fast data transfer for phones and tablets.",
    highlights: [
      "100W power delivery",
      "Reinforced, flexible connectors",
      "2 metres long",
      "Tested for 20,000+ bends"
    ],
    specs: {
      Connectors: "USB-C to USB-C",
      Power: "Up to 100 W",
      Length: "2 m",
      "Data speed": "480 Mbps"
    },
    price: 2499,
    discountPrice: 1999,
    stockQuantity: 150,
    rating: 4.7,
    reviewCount: 402,
    isFeatured: false,
    createdAt: "2026-03-28",
    images: [
      { url: unsplash("1615086169217-83e1c06c9f4f"), alt: "USB-C cable connector on a black background" },
    ],
  },
  {
    id: "p16",
    slug: "nyxon-phantom-ultralight-wireless-gaming-mouse",
    name: "Phantom Ultralight Wireless Gaming Mouse",
    brand: "nyxon",
    category: "gaming-gear",
    shortDescription: "Ultralight 59 g wireless gaming mouse with a precise 26K sensor.",
    description: "Nyxon Phantom's honeycomb shell keeps it just 59 g, so fast flicks feel effortless. The 26,000 DPI sensor tracks every movement, and the low-latency wireless connection feels as fast as a cable.",
    highlights: [
      "Only 59 g",
      "26,000 DPI optical sensor",
      "Low-latency 2.4 GHz wireless",
      "Up to 70 hours of battery"
    ],
    specs: {
      Sensor: "Optical, 26,000 DPI",
      Weight: "59 g",
      Connection: "2.4 GHz wireless, USB-C",
      Battery: "Up to 70 hours"
    },
    price: 39999,
    discountPrice: 35999,
    stockQuantity: 16,
    rating: 4.8,
    reviewCount: 330,
    isFeatured: true,
    createdAt: "2026-10-12",
    images: [
      { url: unsplash("1771444700533-ff7aa34d29fe"), alt: "Black honeycomb gaming mouse on a patterned mouse pad" },
    ],
  },
  {
    id: "p17",
    slug: "nyxon-strike-rgb-mechanical-keyboard",
    name: "Strike RGB Mechanical Keyboard",
    brand: "nyxon",
    category: "gaming-gear",
    shortDescription: "Compact tenkeyless mechanical gaming keyboard with per-key RGB.",
    description: "Nyxon Strike uses tactile mechanical switches for fast, satisfying key presses. Customise the per-key RGB lighting and macros to match your games.",
    highlights: [
      "Tactile mechanical switches",
      "Per-key RGB lighting",
      "Hot-swappable switches",
      "Detachable USB-C cable"
    ],
    specs: {
      Layout: "Tenkeyless (87 keys)",
      Switches: "Tactile mechanical, hot-swap",
      Lighting: "Per-key RGB",
      Connection: "USB-C wired"
    },
    price: 49999,
    discountPrice: null,
    stockQuantity: 8,
    rating: 4.6,
    reviewCount: 141,
    isFeatured: false,
    createdAt: "2026-08-05",
    images: [
      { url: unsplash("1635987391914-cb84b567e68f"), alt: "Black and white mechanical keyboard with red keys" },
    ],
  },
  {
    id: "p18",
    slug: "nyxon-echo-7-1-surround-gaming-headset",
    name: "Echo 7.1 Surround Gaming Headset",
    brand: "nyxon",
    category: "gaming-gear",
    shortDescription: "Comfortable gaming headset with 7.1 virtual surround sound.",
    description: "Hear footsteps before they reach you. Nyxon Echo's 7.1 surround sound and 50 mm drivers give clear positional audio, and the noise-cancelling mic keeps your voice clear for your team.",
    highlights: [
      "7.1 virtual surround sound",
      "50 mm drivers",
      "Detachable noise-cancelling mic",
      "Memory-foam ear cushions"
    ],
    specs: {
      Drivers: "50 mm",
      Sound: "7.1 virtual surround",
      Connection: "USB / 3.5 mm",
      Weight: "300 g"
    },
    price: 24999,
    discountPrice: 21999,
    stockQuantity: 30,
    rating: 4.7,
    reviewCount: 459,
    isFeatured: false,
    createdAt: "2026-04-09",
    images: [
      { url: unsplash("1610041321327-b794c052db27"), alt: "Black gaming headset on a desk lit in purple and blue" },
    ],
  },
  {
    id: "p19",
    slug: "nyxon-pulse-wireless-game-controller",
    name: "Pulse Wireless Game Controller",
    brand: "nyxon",
    category: "gaming-gear",
    shortDescription: "Wireless controller for PC and mobile with Hall-effect sticks.",
    description: "Nyxon Pulse works with PC, Android and iOS. Hall-effect joysticks resist drift, and the rumble motors and textured grips make every game feel more alive.",
    highlights: [
      "Hall-effect sticks (no drift)",
      "Works with PC, Android and iOS",
      "Dual rumble motors",
      "Up to 20 hours of battery"
    ],
    specs: {
      Connection: "Bluetooth, 2.4 GHz, USB-C",
      Compatibility: "PC, Android, iOS",
      Battery: "Up to 20 hours",
      Weight: "230 g"
    },
    price: 21999,
    discountPrice: null,
    stockQuantity: 19,
    rating: 4.8,
    reviewCount: 377,
    isFeatured: false,
    createdAt: "2026-07-22",
    images: [
      { url: unsplash("1768166206522-dfffc0783b0c"), alt: "White wireless game controller on a black background" },
    ],
  },
  {
    id: "p20",
    slug: "nyxon-extended-desk-gaming-mouse-pad",
    name: "Extended Desk Gaming Mouse Pad",
    brand: "nyxon",
    category: "gaming-gear",
    shortDescription: "Large desk-size mouse pad with a smooth, fast surface.",
    description: "The Nyxon Extended pad covers your keyboard and mouse area with a smooth, fast surface. The rubber base stays put, and a water-resistant coating makes spills easy to wipe away.",
    highlights: [
      "Desk-size 80 × 30 cm surface",
      "Water-resistant coating",
      "Non-slip rubber base",
      "Stitched edges against fraying"
    ],
    specs: {
      Size: "80 × 30 cm",
      Thickness: "4 mm",
      Surface: "Smooth micro-weave cloth",
      Base: "Non-slip rubber"
    },
    price: 3499,
    discountPrice: 2999,
    stockQuantity: 70,
    rating: 4.3,
    reviewCount: 205,
    isFeatured: false,
    createdAt: "2026-02-27",
    images: [
      { url: unsplash("1727417453138-7d8efdd70fb3"), alt: "Gaming mouse on a large dark desk pad" },
    ],
  },
  {
    id: "p21",
    slug: "orvio-flow-wireless-ergonomic-mouse",
    name: "Flow Wireless Ergonomic Mouse",
    brand: "orvio",
    category: "computer-accessories",
    shortDescription: "Comfortable wireless mouse for long work days.",
    description: "Orvio Flow is shaped to support your hand through long work sessions. It glides on almost any surface, switches between three devices, and lasts up to 70 days on a charge.",
    highlights: [
      "Ergonomic, hand-supporting shape",
      "Switch between 3 devices",
      "Quiet clicks",
      "Up to 70 days per charge"
    ],
    specs: {
      Sensor: "8,000 DPI",
      Connection: "Bluetooth, USB receiver",
      Battery: "Up to 70 days",
      Weight: "141 g"
    },
    price: 29999,
    discountPrice: null,
    stockQuantity: 20,
    rating: 4.9,
    reviewCount: 512,
    isFeatured: true,
    createdAt: "2026-09-09",
    images: [
      { url: unsplash("1527864550417-7fd91fc51a46"), alt: "Grey and black wireless computer mouse" },
    ],
  },
  {
    id: "p22",
    slug: "orvio-slim-wireless-keyboard",
    name: "Slim Wireless Keyboard",
    brand: "orvio",
    category: "computer-accessories",
    shortDescription: "Low-profile wireless keyboard with quiet, comfortable keys.",
    description: "Orvio Slim brings a clean look to your desk. Its quiet, low-profile keys are comfortable for hours of typing, and backlighting turns on automatically when your hands come near.",
    highlights: [
      "Quiet low-profile keys",
      "Smart backlighting",
      "Connect up to 3 devices",
      "USB-C rechargeable"
    ],
    specs: {
      Layout: "Full-size",
      Connection: "Bluetooth, USB receiver",
      Battery: "Up to 10 days (backlight on)",
      Charging: "USB-C"
    },
    price: 32999,
    discountPrice: 29999,
    stockQuantity: 13,
    rating: 4.7,
    reviewCount: 198,
    isFeatured: false,
    createdAt: "2026-06-23",
    images: [
      { url: unsplash("1587829741301-dc798b83add3"), alt: "Slim white wireless keyboard" },
    ],
  },
  {
    id: "p23",
    slug: "corelink-7-port-usb-3-0-hub-with-power-switches",
    name: "7-Port USB 3.0 Hub with Power Switches",
    brand: "corelink",
    category: "computer-accessories",
    shortDescription: "Seven fast USB ports, each with its own on/off switch.",
    description: "Corelink's hub turns one USB port into seven. Each port has its own switch and light, so you can power devices on and off without unplugging them.",
    highlights: [
      "7 × USB 3.0 ports",
      "On/off switch for every port",
      "Up to 5 Gbps transfer speed",
      "LED light for each port"
    ],
    specs: {
      Ports: "7× USB-A 3.0",
      Speed: "Up to 5 Gbps",
      Switches: "One per port",
      Cable: "USB-A, 1 m"
    },
    price: 5999,
    discountPrice: 4999,
    stockQuantity: 42,
    rating: 4.5,
    reviewCount: 233,
    isFeatured: false,
    createdAt: "2026-05-14",
    images: [
      { url: unsplash("1760376789487-994070337c76"), alt: "Black USB hub with seven ports and power switches" },
    ],
  },
  {
    id: "p24",
    slug: "orvio-lift-aluminium-laptop-stand",
    name: "Lift Aluminium Laptop Stand",
    brand: "orvio",
    category: "computer-accessories",
    shortDescription: "Adjustable aluminium stand that raises your laptop to eye level.",
    description: "Orvio Lift raises your screen to a healthier height and helps your laptop stay cool. It folds flat to fit in your bag, and the rubber pads keep it steady.",
    highlights: [
      "Raises screen to eye level",
      "Six height settings",
      "Folds flat for travel",
      "Fits 10–17 inch laptops"
    ],
    specs: {
      Material: "Aluminium",
      Fits: "10–17 inch laptops",
      "Max load": "8 kg",
      Weight: "260 g"
    },
    price: 6999,
    discountPrice: null,
    stockQuantity: 35,
    rating: 4.6,
    reviewCount: 167,
    isFeatured: false,
    createdAt: "2026-01-30",
    images: [
      { url: unsplash("1629317480826-910f729d1709"), alt: "Laptop on a silver aluminium stand on a wooden desk" },
    ],
  },
  {
    id: "p25",
    slug: "orvio-vision-1080p-hd-webcam",
    name: "Vision 1080p HD Webcam",
    brand: "orvio",
    category: "computer-accessories",
    shortDescription: "Full HD webcam with auto-focus and dual microphones.",
    description: "Look sharp on every call. Orvio Vision records in 1080p at 60 fps, adjusts to low light automatically, and its dual microphones pick up your voice clearly.",
    highlights: [
      "1080p at 60 fps",
      "Auto-focus and low-light correction",
      "Dual noise-reducing mics",
      "Privacy shutter"
    ],
    specs: {
      Resolution: "1080p, 60 fps",
      "Field of view": "90°",
      Microphones: "Dual",
      Connection: "USB-C"
    },
    price: 21999,
    discountPrice: 18999,
    stockQuantity: 4,
    rating: 4.6,
    reviewCount: 284,
    isFeatured: false,
    createdAt: "2026-08-16",
    images: [
      { url: unsplash("1762681290673-ba1ad4ea0875"), alt: "Webcam mounted on top of a computer monitor" },
    ],
  },
  {
    id: "p26",
    slug: "lumora-mini-smart-speaker",
    name: "Mini Smart Speaker",
    brand: "lumora",
    category: "smart-home",
    shortDescription: "Compact voice-controlled speaker for music and smart home control.",
    description: "Lumora Mini answers questions, plays music and controls your lights and plugs with your voice. It fits on any shelf and fills a small room with clear sound.",
    highlights: [
      "Voice assistant built in",
      "Controls smart lights and devices",
      "360° sound",
      "Mic mute switch for privacy"
    ],
    specs: {
      Connection: "Wi-Fi, Bluetooth",
      Speaker: "360°",
      Size: "9.8 × 8.4 cm",
      Power: "Wall adapter"
    },
    price: 13999,
    discountPrice: null,
    stockQuantity: 27,
    rating: 4.5,
    reviewCount: 143,
    isFeatured: false,
    createdAt: "2026-04-30",
    images: [
      { url: unsplash("1640826808046-6d4d4faa30c8"), alt: "Small round grey smart speaker on a table" },
    ],
  },
  {
    id: "p27",
    slug: "lumora-home-360-smart-speaker",
    name: "Home 360° Smart Speaker",
    brand: "lumora",
    category: "smart-home",
    shortDescription: "Room-filling smart speaker with rich 360° sound.",
    description: "Lumora Home pairs powerful 360° sound with a built-in voice assistant. It adapts its sound to your room and acts as the hub for your Lumora and Hivo smart devices.",
    highlights: [
      "Rich 360° room-filling sound",
      "Voice assistant built in",
      "Smart home hub",
      "Room-adaptive sound tuning"
    ],
    specs: {
      Connection: "Wi-Fi, Bluetooth",
      Speaker: "360°, woofer + 5 tweeters",
      Height: "17 cm",
      Power: "Wall adapter"
    },
    price: 15999,
    discountPrice: 13999,
    stockQuantity: 24,
    rating: 4.6,
    reviewCount: 219,
    isFeatured: true,
    createdAt: "2026-10-25",
    images: [
      { url: unsplash("1761384409444-2f8359d67a69"), alt: "White fabric-covered smart speaker" },
    ],
  },
  {
    id: "p28",
    slug: "hivo-cam-360-wi-fi-security-camera",
    name: "Cam 360 Wi-Fi Security Camera",
    brand: "hivo",
    category: "smart-home",
    shortDescription: "Wi-Fi security camera with night vision and motion alerts.",
    description: "Hivo Cam 360 lets you check on your home from your phone. It sends alerts when it sees motion, sees clearly at night, and lets you talk through the built-in speaker.",
    highlights: [
      "1080p video with night vision",
      "Motion alerts to your phone",
      "Two-way talk",
      "Weather-resistant"
    ],
    specs: {
      Resolution: "1080p",
      "Night vision": "Up to 10 m",
      Connection: "2.4 GHz Wi-Fi",
      Storage: "microSD up to 256 GB"
    },
    price: 8499,
    discountPrice: 7299,
    stockQuantity: 38,
    rating: 4.5,
    reviewCount: 306,
    isFeatured: false,
    createdAt: "2026-07-15",
    images: [
      { url: unsplash("1549109926-58f039549485"), alt: "White home security camera mounted on a wall" },
    ],
  },
  {
    id: "p29",
    slug: "lumora-smart-led-colour-bulb",
    name: "Smart LED Colour Bulb",
    brand: "lumora",
    category: "smart-home",
    shortDescription: "App and voice controlled bulb with 16 million colours.",
    description: "Set the mood in any room with Lumora's colour bulb. Choose from 16 million colours or warm and cool whites, set schedules, and control it with your voice or phone.",
    highlights: [
      "16 million colours + tunable white",
      "Voice and app control",
      "Schedules and scenes",
      "No hub needed"
    ],
    specs: {
      Brightness: "806 lumens",
      Power: "9 W (60 W equivalent)",
      Base: "E27",
      Connection: "Wi-Fi"
    },
    price: 2999,
    discountPrice: null,
    stockQuantity: 90,
    rating: 4.3,
    reviewCount: 178,
    isFeatured: false,
    createdAt: "2026-03-05",
    images: [
      { url: unsplash("1712294252418-680891540aa8"), alt: "Smart LED bulb glowing pink and orange" },
    ],
  },
  {
    id: "p30",
    slug: "hivo-smart-wi-fi-thermostat",
    name: "Smart Wi-Fi Thermostat",
    brand: "hivo",
    category: "smart-home",
    shortDescription: "Learning thermostat that keeps your home comfortable and saves energy.",
    description: "Hivo's thermostat learns the temperatures you like and builds a schedule automatically. Adjust it from your phone on the way home, and see how much energy you save each month.",
    highlights: [
      "Learns your schedule",
      "Control from your phone",
      "Energy-saving reports",
      "Clear, bright display"
    ],
    specs: {
      Connection: "Wi-Fi",
      Display: "Colour, round",
      Control: "App, voice, touch ring",
      Installation: "Wall-mounted"
    },
    price: 24999,
    discountPrice: 21999,
    stockQuantity: 55,
    rating: 4.4,
    reviewCount: 121,
    isFeatured: false,
    createdAt: "2026-09-24",
    images: [
      { url: unsplash("1545259742-b4fd8fea67e4"), alt: "Round smart thermostat with a blue display on a wall" },
    ],
  },
];
