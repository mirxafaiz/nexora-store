# NEXORA — Brand Guidelines

> **What this document is for:** It describes *who* NEXORA is: its name, logo, voice, colours and imagery.
> Every page, button and product description should "sound" and "look" like the same brand.
> Exact technical values (CSS tokens, sizes) live in `DESIGN_SYSTEM.md`.

---

## 1. Brand basics

| Item | Value |
|---|---|
| Brand name | **NEXORA** |
| Industry | Electronics & Gadgets |
| Website type | E-commerce store (university portfolio project, not a real shop) |
| Tagline | **Modern Technology. Smarter Living.** |
| Market | Pakistan (all prices in PKR) |
| Language | English |

### Brand idea in one sentence
NEXORA is a modern, trustworthy gadget store that makes premium technology feel simple to choose and easy to buy.

### Brand personality
- **Modern:** clean layouts, bold type, dark tech-studio visuals.
- **Confident:** short, clear statements, without hype.
- **Helpful:** explains products in plain language (what it does, why it matters).
- **Premium but approachable:** looks high-end but never feels intimidating.

---

## 2. Design reference

The visual direction follows the **GEDTECH** reference images supplied by the project owner:

- Dark (black) brand panels with a **soft orange glow** in the corners.
- A light, clean shopping interface (white / Alabaster background) for browsing.
- **Orange** as the single accent colour for actions, highlights and badges.
- **Orbitron** (futuristic display font) for the logo and big headlines; **Montserrat** for everything else.
- Rounded cards, pill-shaped buttons and generous white space.

We copy the **style** (colours, fonts, layout, spacing), **not** the GEDTECH name or logo.

---

## 3. Logo

The NEXORA logo is a **wordmark**, made from text only and set in Orbitron.

```
NEX ORA
└─┬─┘└─┬─┘
  │    └── Sunset Orange (#FE5A45)
  └─────── White on dark backgrounds / Black on light backgrounds
```

- Written in capitals: `NEXORA`, never `Nexora` inside the logo.
- First part **NEX** uses the base colour (white on dark, black on light).
- Second part **ORA** is always **Sunset Orange #FE5A45**. This mirrors the two-tone GEDTECH logo.
- Font: Orbitron, weight 700, slight letter spacing (`0.02em`).
- **No ® symbol.** NEXORA is not a registered trademark, so we don't claim it is.
- Minimum clear space around the logo: the height of the letter "N".
- Minimum size: 96 px wide on screen.

**Favicon / app icon:** a rounded black square with an orange Orbitron **"N"**.

**Don'ts**
- Don't stretch, rotate or outline the logo.
- Don't change the colours of NEX / ORA.
- Don't place the logo on busy photos without a dark overlay.

---

## 4. Colour palette (from the reference, nothing added)

| Name | Hex | Role |
|---|---|---|
| **Sunset Orange** | `#FE5A45` | Primary accent: main buttons, sale badges, active states, logo "ORA" |
| **Coral** | `#FD814C` | Secondary accent: glows, gradients, decorative highlights only |
| **Black** | `#000000` | Dark brand panels, hero banners, footer, main text |
| **Mine Shaft** | `#292929` | Dark cards, hover state for dark buttons |
| **Ship Gray** | `#3F3D41` | Secondary text, icons, borders on dark backgrounds |
| **Alabaster** | `#FAFAFA` | Page background sections, product image backgrounds |
| **White** | `#FFFFFF` | Main page background, cards, text on dark panels |

**Colour balance** (roughly): 60% white/Alabaster · 30% black/greys · 10% orange.
Orange should feel special, so use it for the *one* thing we want users to click.

---

## 5. Typography

| Font | Used for | Feel |
|---|---|---|
| **Orbitron** | Logo, hero headlines, big promotional numbers (e.g. "10% OFF") | Futuristic, techy |
| **Montserrat** | Section headings, navigation, product names, body text, buttons, forms | Clean, modern, very readable |

Rule: **Orbitron is the spice, Montserrat is the meal.** Never use Orbitron for paragraphs or small text.

---

## 6. Voice & tone

| Do | Don't |
|---|---|
| "Noise cancelling that actually blocks the city." | "THE MOST AMAZING HEADPHONES EVER!!!" |
| "Free delivery on orders over Rs 5,000." | "Hurry!!! Limited time only!!!" |
| "Only 3 left in stock." | Fake countdown timers or fake urgency |
| Short sentences, active voice | Long technical jargon without explanation |

**Button text** is a clear action: *Add to Cart*, *Shop Now*, *Explore Now*, *Checkout*.
**Product descriptions:** one-line summary, then 3–5 short benefit points, then specs.

### Example copy
- Hero: **"Grab up to 15% off on selected audio."** / button: *Explore Now →*
- Section titles: *Shop by Categories*, *Featured Products*, *New Arrivals*, *Best Sellers*
- Trust strip: *Free Delivery over Rs 5,000 · 7-Day Easy Returns · 1-Year Warranty · Cash on Delivery*

---

## 7. Imagery style

| Where | Style |
|---|---|
| Hero banners & promo panels | Product shot on a **dark/black background**, dramatic lighting, warm orange glow behind it |
| Product cards & product pages | Product on a **clean, light, neutral background**, centred, consistent square crop |
| Category tiles | One clear product per category, same framing for all six |

Rules:
- Photos must **accurately show the product type** (headphones look like headphones, a power bank looks like a power bank).
- No people's faces as the main subject; the product is the hero.
- All images come from royalty-free sources (see `DESIGN_SYSTEM.md → Images`).
- Product brands on the site are **made up** (Auralyn, Voltrix, Nyxon…), so photos must not show a prominent real-brand logo.

---

## 8. Formatting rules

- **Currency:** `Rs 12,499` (prefix "Rs", comma thousands, no decimals).
- **Discounts:** show new price in bold, old price struck through, and a badge `-15%`.
- **Ratings:** `★ 4.7 (128)`, meaning stars plus review count.
- **Stock:** "In stock", "Only 3 left", "Out of stock".
- **Dates:** `30 Nov 2026`.
- **Phone format (demo):** `+92 300 1234567`.
