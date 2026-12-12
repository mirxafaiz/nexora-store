# NEXORA — Design System

> **What this document is for:** It turns the reference design into exact, reusable values: colours, fonts,
> sizes, spacing, corner radius, and how each component (button, product card, header…) looks.
> When we write code, we take values **only from here**, which keeps every page consistent.
>
> **Source of truth:** the GEDTECH reference images. Nothing outside that palette is introduced.

---

## 1. Design principles (taken from the reference)

1. **Light store, dark brand moments.** Browsing areas are white/Alabaster; hero banners, promo panels and the footer are black with an orange corner glow.
2. **One accent colour.** Sunset Orange marks the most important action on screen.
3. **Product first.** Big, clean product photos; lots of white space around them.
4. **Soft geometry.** Rounded cards (16–24 px), pill-shaped buttons, thin light dividers.
5. **Two fonts, clear jobs.** Orbitron = logo and headlines; Montserrat = everything else.

---

## 2. Colours

### 2.1 Palette tokens

| Token (Tailwind name) | Hex | Example class | Use |
|---|---|---|---|
| `brand` (Sunset Orange) | `#FE5A45` | `bg-brand`, `text-brand` | Primary buttons, badges, cart count, active links, stars |
| `coral` | `#FD814C` | `from-coral` | Glows and gradients only (decoration) |
| `ink` (Black) | `#000000` | `bg-ink`, `text-ink` | Dark panels, footer, headings, main text |
| `mine-shaft` | `#292929` | `bg-mine-shaft` | Dark cards, dark button hover |
| `ship-gray` | `#3F3D41` | `text-ship-gray` | Secondary text on light backgrounds, icons |
| `alabaster` | `#FAFAFA` | `bg-alabaster` | Section backgrounds, product image area |
| `white` | `#FFFFFF` | `bg-white` | Page background, cards, text on dark |

**Lines, borders and faint shades** use the palette with transparency instead of new colours:
- Light dividers: `border-ink/10` (black at 10%)
- Card border: `border-ink/5`
- Muted text on dark panels: `text-white/70`
- Borders on dark panels: `border-white/10`

**Status colours (no new colours):**
- Error message / out of stock → `text-brand` + icon
- Success / in stock → `text-ink` + check icon
- Low stock ("Only 3 left") → `text-brand`

### 2.2 Contrast notes (accessibility)

| Combination | Contrast | Use it for |
|---|---|---|
| Black text on white | 21 : 1 ✅ | All body text |
| Ship Gray on white | ~10.7 : 1 ✅ | Secondary text |
| Orange `#FE5A45` on black | ~6.8 : 1 ✅ | Orange text on dark panels |
| White on orange | ~3.1 : 1 ⚠️ | Only for **bold, larger** labels (buttons ≥ 16 px semibold, badges in bold) |
| Orange text on white | ~3.1 : 1 ⚠️ | Only for large/bold text or icons, **never** for small paragraph text |
| Ship Gray on black | ~2 : 1 ❌ | Don't use. Use `text-white/70` instead |

### 2.3 The signature "orange glow"

The reference's dark panels have a warm glow in one or two corners. We build it with a CSS gradient:

```css
/* .glow-panel: black panel with orange glow in the bottom-left & top-right corners */
background:
  radial-gradient(circle at 0% 100%, rgb(254 90 69 / 0.35), transparent 45%),
  radial-gradient(circle at 100% 0%,  rgb(253 129 76 / 0.25), transparent 40%),
  #000000;
```

Used on: hero banner, promo banner, footer, admin stat cards, auth page side panel.

---

## 3. Typography

Fonts are loaded with `next/font/google` (self-hosted automatically, so no extra request to Google).

| Token | Font | Weights loaded |
|---|---|---|
| `font-display` | **Orbitron** | 500, 700 |
| `font-sans` | **Montserrat** | 400, 500, 600, 700 |

### 3.1 Type scale

| Style | Font | Mobile | Desktop | Weight | Used for |
|---|---|---|---|---|---|
| Display | Orbitron | 32 px | 56 px | 700 | Hero headline |
| Promo number | Orbitron | 40 px | 72 px | 700 | "20% OFF" in banners |
| Logo | Orbitron | 22 px | 28 px | 700 | Header logo |
| H1 | Montserrat | 28 px | 40 px | 700 | Page titles ("Shop", product name) |
| H2 | Montserrat | 22 px | 28 px | 700 | Section titles ("Shop by Categories") |
| H3 | Montserrat | 18 px | 20 px | 600 | Card titles, sub-sections |
| Body | Montserrat | 15 px | 16 px | 400 | Paragraphs |
| Small | Montserrat | 13 px | 14 px | 500 | Brand label, meta info |
| Eyebrow | Montserrat | 12 px | 12 px | 600, UPPERCASE, `tracking-widest` | "SEE ALL", "INDUSTRY", top bar |
| Price | Montserrat | 18 px | 20 px | 700 | Product price |

Line height: headings `1.15`, body `1.6`.

---

## 4. Layout & spacing

- **Spacing unit:** 4 px (Tailwind default: `p-1` = 4 px, `p-4` = 16 px…).
- **Container:** max width **1280 px**, centred. Side padding: 16 px mobile · 24 px tablet · 32 px desktop.
- **Section spacing:** 48 px mobile · 80 px desktop between home sections.
- **Grid gaps:** 16 px mobile · 24 px desktop.

### Breakpoints (Tailwind defaults)

| Name | Min width | Typical device |
|---|---|---|
| (base) | 0 | Phones |
| `sm` | 640 px | Large phones |
| `md` | 768 px | Tablets |
| `lg` | 1024 px | Small laptops |
| `xl` | 1280 px | Desktops |

### Grids

| Content | Mobile | Tablet (`md`) | Desktop (`lg`) |
|---|---|---|---|
| Product grid | 2 cols | 3 cols | 4 cols |
| Product grid with filter sidebar | 2 cols | 2 cols | 3 cols |
| Category tiles | horizontal scroll | 3 cols | 6 cols |
| Footer columns | 1 col (stacked) | 2 cols | 4 cols |

---

## 5. Shape, borders, shadows, motion

| Token | Value | Use |
|---|---|---|
| Radius S | 8 px (`rounded-lg`) | Badges, thumbnails |
| Radius M | 12 px (`rounded-xl`) | Inputs, small cards |
| Radius L | 16 px (`rounded-2xl`) | Product cards, category tiles, dark bento cards |
| Radius XL | 24 px (`rounded-3xl`) | Hero & promo banners |
| Pill | `rounded-full` | All buttons, cart badge, slider dots |
| Shadow | `shadow-sm` default; `shadow-lg shadow-ink/5` on card hover | Keep shadows subtle, as in the reference |
| Motion | 200 ms ease-out | Hovers, drawer slide, image zoom (`scale-105`) |

Respect users who turn off animations: `motion-reduce:transition-none`.

---

## 6. Components

### 6.1 Buttons (all pill-shaped)

| Variant | Look | Use |
|---|---|---|
| **Primary** | `bg-brand text-white font-semibold`, hover slightly darker via `hover:brightness-95` | Add to Cart, Explore Now, Checkout |
| **Dark** | `bg-ink text-white`, hover `bg-mine-shaft` | Secondary main actions on light backgrounds |
| **Outline** | `border border-ink/15 text-ink`, hover `border-ink` | View details, filters |
| **Ghost / link** | Text + arrow `→`, uppercase eyebrow style | "SEE ALL →" |

Sizes: `sm` h-9 px-4 · `md` h-11 px-6 · `lg` h-13 px-8. Icon (e.g. `ArrowRight`) sits after the label.
Disabled: 50% opacity, no hover. Loading: small spinner replaces the icon.

### 6.2 Top bar
Black, height 36 px, Eyebrow text in `text-white/70`. Left: "English ▾" · centre: free delivery notice · right: phone icon + "Contact Us". Centre text only on mobile.

### 6.3 Header
White, height 72 px, thin bottom border `border-ink/10`, sticky on scroll.
- **Left:** nav links (Montserrat 14 px, 500). Active link = black + small orange dot/underline; others = Ship Gray.
- **Centre:** NEXORA logo.
- **Right:** icons 20 px (search, heart, user, cart). Cart shows an orange pill badge with item count.
- **Mobile (< `lg`):** hamburger left, logo centre, search + cart right; menu slides in from the left.

### 6.4 Hero banner
- `rounded-3xl` black glow panel, inside the container (not full-bleed), as in the reference.
- Left: headline (Orbitron Display, white), one-line sub-text (`text-white/70`), Primary button.
- Right: product photo on dark background, large.
- Bottom-left: slider dots (active = white pill 24 px, others = `bg-white/30` 8 px dots).
- Faint oversized outline word in the background (e.g. "Headphone", `text-white/5`), as in the reference.
- Mobile: stacked; image on top, text below.

### 6.5 Section heading
H2 left + "SEE ALL →" ghost link right, aligned on one line, `mb-8`.

### 6.6 Category tile
Square-ish tile, `rounded-2xl bg-alabaster`, product image centred (`object-contain`), category name below in H3 small. Hover: image `scale-105`, name turns orange.

### 6.7 Product card (most important component)

```
┌──────────────────────────┐
│ [-15%]              [♡]  │  ← orange badge (top-left), wishlist button (top-right)
│                          │
│       product image      │  ← 1:1 square, bg-alabaster, rounded-2xl
│                          │
│     [ Add to Cart ]      │  ← appears on hover (desktop); always visible icon button on mobile
└──────────────────────────┘
 VOLTRIX                       ← Small / eyebrow, Ship Gray
 PowerCore 24,000mAh 140W…     ← H3 15–16 px, max 2 lines (line-clamp-2)
 ★ 4.8 (210)                   ← orange star + Small text
 Rs 31,999  ~~Rs 34,999~~      ← Price bold black + old price struck-through Ship Gray
```

States: hover = image zoom + soft shadow · out of stock = image at 60% opacity + "Out of stock" label, add button disabled · low stock = "Only 3 left" in orange.

### 6.8 Product detail layout
Desktop: 2 columns (gallery 55% / info 45%). Gallery: main square image `rounded-2xl bg-alabaster` + thumbnail row. Info column order: breadcrumb → brand → H1 → rating → price block → stock → short benefits → quantity selector + Add to Cart (full width) + wishlist → delivery/returns mini-cards. Below: tabs *Description · Specifications*. Mobile: single column.

### 6.9 Form inputs
Height 48 px, `rounded-xl`, `border-ink/15`, `bg-white`. Focus: `border-ink` + 2 px orange focus ring (`ring-brand/40`). Label above (Small, 600). Error text below in `text-brand` with icon.

### 6.10 Badges
`rounded-lg px-2 py-1 text-xs font-bold`. Sale = `bg-brand text-white`. New = `bg-ink text-white`. Featured = `bg-white text-ink border`.

### 6.11 Footer
Black glow panel, full width. Logo + tagline + social icons · 3 link columns · contact block. Headings in Eyebrow style (`text-white`), links `text-white/70` hover white. Bottom row: `border-t border-white/10`, "© 2026 NEXORA · Portfolio project".

### 6.12 Dark stat card (admin)
Copied from the reference's "Current Visits" card: `rounded-2xl` black glow panel, uppercase white title, big number in Orbitron, charts in greys + orange.

### 6.13 Icons
`lucide-react`, stroke width 1.75, sizes 16 / 20 / 24 px, colour inherits from text.

---

## 7. Images

### 7.1 Source
- **Unsplash** (`images.unsplash.com`). Under the Unsplash License, photos may be used free for commercial and non-commercial projects, with no permission needed. We will still credit Unsplash on the About page.
- If a product type has no good Unsplash photo, we will use **Pexels** (`images.pexels.com`, similar free license) as a backup.
- Logo, favicon and small decorative graphics are made by us (SVG) and stored in `public/`.

### 7.2 Next.js setup
Remote images must be allowed in `next.config.mjs`. We will **add** an `images` block and keep your existing settings:

```js
images: {
  remotePatterns: [
    { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
    { protocol: 'https', hostname: 'images.pexels.com', pathname: '/**' },
    // later: your Supabase Storage host, e.g. 'xxxx.supabase.co'
  ],
},
```

### 7.3 Rules for consistency
- Product images: **square 1:1**, rendered with `<Image fill sizes="...">` inside a square box with `object-cover` (or `object-contain` + padding for cut-out style photos).
- URL size parameters for Unsplash: `?w=800&q=80&auto=format&fit=crop`.
- Prefer photos with **light, plain backgrounds** for cards and **dark backgrounds** for hero/promo banners.
- Every image has a descriptive `alt` (e.g. "Black over-ear wireless headphones").
- **Every URL is opened and checked** before it is added to the data file. No broken links, no placeholders.
- All brands are made up, so photos must **not show a clearly readable real brand logo** (e.g. a big Apple or Sony logo). Pick photos where the product is unbranded or the logo is small/hidden, so the photo honestly fits our invented brand.

---

## 8. Tailwind v4 setup (how tokens become classes)

Tailwind v4 is configured **inside `globals.css`** with `@theme` (there is no `tailwind.config.js`). Planned replacement for the default theme block:

```css
@import "tailwindcss";

@theme {
  --color-brand: #FE5A45;
  --color-coral: #FD814C;
  --color-ink: #000000;
  --color-mine-shaft: #292929;
  --color-ship-gray: #3F3D41;
  --color-alabaster: #FAFAFA;

  --font-sans: var(--font-montserrat), ui-sans-serif, system-ui, sans-serif;
  --font-display: var(--font-orbitron), ui-sans-serif, sans-serif;
}
```

After this, classes like `bg-brand`, `text-ship-gray` and `font-display` work automatically.
The default dark-mode block will be removed because the reference uses one fixed look (light store + dark panels).

## 9. Polish rules (check before publishing)

Seventeen finishing rules, added December 2026. Every new page and component should follow them.

| # | Rule | How NEXORA does it |
|---|---|---|
| 1 | Fewer alignment lines | Content shares the same left edges and grid; no decorative offsets (the About collage is a clean 2×2 grid). |
| 2 | Meta tags + preview image | Every page has a title and description. `app/opengraph-image.png` (1200×630) is the default share image; products and categories use their own photo. |
| 3 | 24 fps or more | Only CSS transitions (smooth at the screen's refresh rate); no GIFs or choppy animations. |
| 4 | All shades the same hue | Greys are transparent versions of one black (`ink/10`, `ink/15`, `white/70`) plus the fixed brand palette. |
| 5 | Buttons on one line | `Button` uses `whitespace-nowrap`; button labels never wrap. |
| 6 | Eased gradients | Glows (`glow-panel`) and photo fades (`fade-bottom`, `fade-left-35`, `fade-left-30`) use eased colour stops, so there is no visible edge. |
| 7 | Slashed zeros in code | `code`, `kbd`, `samp`, `pre` use `slashed-zero`. Orbitron (order numbers) already has a slashed zero. |
| 8 | Fade overlaps as a group | Fade the whole block (slide, menu, drawer), never its overlapping children one by one. |
| 9 | Highlights stick out | Selected text is brand orange with white text (`::selection`). |
| 10 | Use the design system | Only the colour tokens in section 2 and the components in section 6; no raw hex or Tailwind palette colours in components. |
| 11 | Keep the focus ring | Never remove focus outlines; `:focus-visible` shows a 2px brand outline everywhere. |
| 12 | Nothing scrolls sideways | Test every page at 320–375px; give flex/grid children `min-w-0` when they hold long content. |
| 13 | No thin small text | Minimum 12px (`text-xs`); no light/thin weights for small text. |
| 14 | Urgency in words | Say it: "Only 3 left", "Out of stock"; never colour alone. |
| 15 | Full screens in svh | For full-height sections use `h-svh` / `min-h-svh`, never `h-screen` / `100vh` (mobile browser bars). |
| 16 | Tint shadows on colour | Shadows under coloured elements take that colour (primary button: orange shadow; card button: `hover:shadow-brand/40`). |
| 17 | Hang the quote marks | `hanging-punctuation` is on; a quote that starts a paragraph keeps the text edge straight. |
