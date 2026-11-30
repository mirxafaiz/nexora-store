# NEXORA — Project Requirements

> **What this document is for:** It lists *what* the website must do: pages, features, demo products,
> technical rules and the build order. Think of it as the checklist we test the finished site against.

---

## 1. Project overview

| Item | Value |
|---|---|
| Project name | `my-store` (brand: **NEXORA**) |
| Purpose | University portfolio project: a complete, professional-looking full-stack e-commerce website |
| Not | A real commercial store. No real payments, no real deliveries |
| Industry | Electronics & Gadgets |
| Currency | PKR (Pakistani Rupee) |

### Tech stack

| Tool | Version in project | What it does (simple words) |
|---|---|---|
| **Next.js** | 16.4.6 (App Router) | The framework: pages, routing, server rendering |
| **React** | 19.3.0 | Builds the interface out of reusable components |
| **JavaScript** | — | The programming language (no TypeScript) |
| **Tailwind CSS** | 4.3.3 | Styling with utility classes, configured in CSS (no `tailwind.config.js` in v4) |
| **Supabase** | to add later | Online database (PostgreSQL) + user login (Auth) + image storage |
| **Git / GitHub** | — | Saves versions of the code and hosts it online |

### Extra packages we plan to add (with your approval, one step at a time)

| Package | Why |
|---|---|
| `lucide-react` | Clean, consistent icons (cart, heart, search, arrows) |
| `@supabase/supabase-js` | Talks to the Supabase database |
| `@supabase/ssr` | Lets Next.js server pages know who is logged in (Supabase Auth with cookies) |

---

## 2. Users

| User | Can do |
|---|---|
| **Guest** (not logged in) | Browse, search, filter, view products, add to cart |
| **Customer** (logged in) | Everything above + checkout, see order history, wishlist, edit profile |
| **Admin** | Add / edit / delete products, update order status, see simple stats |

---

## 3. Pages

| # | Page | URL | Priority |
|---|---|---|---|
| 1 | Home | `/` | Must |
| 2 | Shop (all products) | `/shop` | Must |
| 3 | Category | `/category/[slug]`, e.g. `/category/audio-devices` | Must |
| 4 | Product detail | `/product/[slug]` | Must |
| 5 | Search results | `/search?q=...` | Must |
| 6 | Cart | `/cart` | Must |
| 7 | Checkout | `/checkout` | Must |
| 8 | Order confirmation | `/checkout/success` | Must |
| 9 | Login / Register | `/login`, `/register` | Must |
| 10 | My account & orders | `/account`, `/account/orders` | Must |
| 11 | Wishlist | `/wishlist` | Should |
| 12 | About Us | `/about` | Should |
| 13 | Contact Us | `/contact` | Should |
| 14 | 404 Not Found | any unknown URL | Must |
| 15 | Admin dashboard | `/admin`, `/admin/products`, `/admin/orders` | Must |

**Must** = required for the project to be complete · **Should** = strongly wanted · **Could** = bonus if time allows.

---

## 4. Features by page

### 4.1 Global (every page)
- **Top bar:** language label "English", centre notice "Free delivery on orders over Rs 5,000", right "Contact Us".
- **Header:** nav links on the left (Home, Categories ▾, Shop, About Us), **NEXORA logo in the centre**, icons on the right (search, wishlist, account, cart with orange item-count badge). This follows the reference layout.
- **Mobile header:** logo + cart + hamburger menu that slides in.
- **Footer:** black background with orange corner glow, logo, tagline, link columns (Shop, Help, Company), contact info, social icons, copyright line.

### 4.2 Home
1. **Hero banner:** rounded black panel, headline left (Orbitron), product image right, orange *Explore Now →* button, slide dots (2–3 slides that auto-rotate).
2. **Shop by Categories:** 6 category tiles with images + "See all →" link.
3. **Featured Products:** grid of products where `is_featured = true`.
4. **Promo banner:** dark panel with orange glow (e.g. "Gaming Week, up to 20% off").
5. **New Arrivals / Best Sellers:** tabs or two product rows.
6. **Trust strip:** Free delivery · Easy returns · Warranty · Cash on delivery.
7. **Brands strip:** names of the brands we stock.

### 4.3 Shop & Category pages
- Product grid (2 columns mobile, 3 tablet, 4 desktop).
- **Filters:** category, brand, price range, "on sale only", "in stock only".
- **Sort:** Featured, Price low→high, Price high→low, Top rated, Newest.
- Product count ("Showing 12 of 30 products").
- Filters in a side panel on desktop and a slide-up drawer on mobile.
- Filters/sort are saved in the URL (e.g. `?brand=voltrix&sort=price-asc`) so links can be shared.

### 4.4 Product detail
- Image gallery (main image + thumbnails).
- Brand, name, rating, price (with discount + badge), stock status.
- Quantity selector (cannot exceed stock), **Add to Cart**, **Add to Wishlist**.
- Short benefit list, full description, specifications table.
- Breadcrumb: Home / Audio Devices / Product name.
- "You may also like": 4 products from the same category.

### 4.5 Cart
- List of items with image, name, price, quantity +/−, remove.
- Order summary: subtotal, shipping (free over Rs 5,000, otherwise Rs 250), total.
- Cart is saved in the browser (`localStorage`) so it survives a page refresh.
- Empty-cart state with a *Continue Shopping* button.

### 4.6 Checkout
- Must be logged in (redirect to login, then back).
- Form: full name, phone, address, city, postal code, notes.
- Payment method: **Cash on Delivery (demo)** only. No real payment is taken.
- Form validation with clear error messages.
- On submit: order is saved in Supabase, stock is reduced, cart is cleared, user sees the success page with the order number (e.g. `NX-1048`).

### 4.7 Account
- Register / login with email + password (Supabase Auth).
- Profile: name, phone.
- Order history with status (Pending, Processing, Shipped, Delivered, Cancelled).

### 4.8 Admin
- Only users with `role = 'admin'` can open it.
- Product list with add / edit / delete (including stock, discount and featured status).
- Order list with status update.
- Simple stats cards (total orders, revenue, products, low-stock count) in the dark-card style of the reference.

---

## 5. Product categories

| # | Category | Slug |
|---|---|---|
| 1 | Audio Devices | `audio-devices` |
| 2 | Smart Wearables | `smart-wearables` |
| 3 | Charging & Power | `charging-power` |
| 4 | Gaming Gear | `gaming-gear` |
| 5 | Computer Accessories | `computer-accessories` |
| 6 | Smart Home | `smart-home` |

---

## 6. Demo products (30)

> **All brands are made up for this portfolio** (any match with a real company is unintended). Using invented
> brands means every photo can honestly match its product: no real logo on the box has to agree with the name.
> Prices are **realistic demo prices**, not live market prices.
> `—` in Discount means no discount. ★ = featured on the home page.
> Some items have low stock and one is out of stock on purpose, so we can show those states.

### 6.1 Demo brands (10)

| Brand | Main category | Personality |
|---|---|---|
| **Auralyn** | Audio Devices | Premium sound, studio feel |
| **Sonavo** | Audio Devices | Affordable everyday audio |
| **Vexa** | Smart Wearables | Premium smartwatches |
| **Pulso** | Smart Wearables | Fitness bands & sporty watches |
| **Voltrix** | Charging & Power | Fast, high-power charging |
| **Corelink** | Charging & Power / Computer Accessories | Cables, hubs, value power banks |
| **Nyxon** | Gaming Gear | RGB gaming gear |
| **Orvio** | Computer Accessories | Minimal work-desk accessories |
| **Lumora** | Smart Home | Smart speakers & lighting |
| **Hivo** | Smart Home | Home security & climate control |

### 6.2 Product list

| # | Product | Brand | Category | Price (Rs) | Discount (Rs) | Stock | Rating (reviews) |
|---|---|---|---|---|---|---|---|
| 1 | Studio ANC Wireless Headphones ★ | Auralyn | Audio | 109,999 | 99,999 | 14 | 4.8 (412) |
| 2 | Beat On-Ear Wireless Headphones | Sonavo | Audio | 14,999 | 12,499 | 40 | 4.5 (236) |
| 3 | Buds Lite True Wireless Earbuds | Sonavo | Audio | 6,499 | 5,499 | 65 | 4.3 (518) |
| 4 | Boom Portable Bluetooth Speaker ★ | Auralyn | Audio | 39,999 | — | 22 | 4.7 (301) |
| 5 | Quiet 30 ANC Over-Ear Headphones | Sonavo | Audio | 22,999 | 19,999 | 3 | 4.6 (189) |
| 6 | Watch Pro 44mm Smartwatch | Vexa | Wearables | 89,999 | — | 9 | 4.7 (264) |
| 7 | Watch Active 40mm Smartwatch ★ | Vexa | Wearables | 74,999 | 67,999 | 12 | 4.6 (175) |
| 8 | Band 8 Fitness Tracker | Pulso | Wearables | 11,999 | 9,999 | 80 | 4.4 (640) |
| 9 | Trek GPS Sports Watch | Pulso | Wearables | 44,999 | — | 17 | 4.5 (122) |
| 10 | Fit Lite Smart Watch | Pulso | Wearables | 8,999 | 7,499 | 0 | 4.2 (96) |
| 11 | PowerCore 24,000mAh 140W Power Bank ★ | Voltrix | Charging | 34,999 | 31,999 | 25 | 4.8 (210) |
| 12 | Nano 65W GaN USB-C Charger | Voltrix | Charging | 12,999 | — | 48 | 4.7 (154) |
| 13 | 20,000mAh 22.5W Fast-Charge Power Bank | Corelink | Charging | 8,999 | 7,999 | 60 | 4.4 (287) |
| 14 | 15W Fast Wireless Charging Pad | Voltrix | Charging | 5,999 | 4,999 | 11 | 4.6 (88) |
| 15 | 100W USB-C to USB-C Cable 2m | Corelink | Charging | 2,499 | 1,999 | 150 | 4.7 (402) |
| 16 | Phantom Ultralight Wireless Gaming Mouse ★ | Nyxon | Gaming | 39,999 | 35,999 | 16 | 4.8 (330) |
| 17 | Strike RGB Mechanical Keyboard | Nyxon | Gaming | 49,999 | — | 8 | 4.6 (141) |
| 18 | Echo 7.1 Surround Gaming Headset | Nyxon | Gaming | 24,999 | 21,999 | 30 | 4.7 (459) |
| 19 | Pulse Wireless Game Controller | Nyxon | Gaming | 21,999 | — | 19 | 4.8 (377) |
| 20 | Extended Desk Gaming Mouse Pad | Nyxon | Gaming | 3,499 | 2,999 | 70 | 4.3 (205) |
| 21 | Flow Wireless Ergonomic Mouse ★ | Orvio | Computer Acc. | 29,999 | — | 20 | 4.9 (512) |
| 22 | Slim Wireless Keyboard | Orvio | Computer Acc. | 32,999 | 29,999 | 13 | 4.7 (198) |
| 23 | 7-Port USB 3.0 Hub with Power Switches | Corelink | Computer Acc. | 5,999 | 4,999 | 42 | 4.5 (233) |
| 24 | Lift Aluminium Laptop Stand | Orvio | Computer Acc. | 6,999 | — | 35 | 4.6 (167) |
| 25 | Vision 1080p HD Webcam | Orvio | Computer Acc. | 21,999 | 18,999 | 4 | 4.6 (284) |
| 26 | Mini Smart Speaker | Lumora | Smart Home | 13,999 | — | 27 | 4.5 (143) |
| 27 | Home 360° Smart Speaker ★ | Lumora | Smart Home | 15,999 | 13,999 | 24 | 4.6 (219) |
| 28 | Cam 360 Wi-Fi Security Camera | Hivo | Smart Home | 8,499 | 7,299 | 38 | 4.5 (306) |
| 29 | Smart LED Colour Bulb | Lumora | Smart Home | 2,999 | — | 90 | 4.3 (178) |
| 30 | Smart Wi-Fi Thermostat | Hivo | Smart Home | 24,999 | 21,999 | 55 | 4.4 (121) |

Each product also has: a URL slug (e.g. `auralyn-studio-anc-wireless-headphones`), a one-line summary,
a full description, 4 benefit points, a specifications list and 1 verified photo (the gallery supports more later).

> **Changed in Step 3** so every photo honestly matches its product: #14 was a 3-in-1 charging *stand* (no matching free
> photo, now a charging *pad*, repriced), #27 dropped "with Clock" (photo shows no clock), #30 was a smart *plug*
> (no usable free photo, now a smart thermostat).
> **Changed after a close photo check:** #1, #15 got new photos (old ones showed real brand logos); #15 is no longer
> "braided", #20 dropped "RGB", #23 became a 7-port USB hub (repriced) and #17 is tenkeyless, all to match their photos.

---

## 7. Non-functional requirements

| Area | Requirement |
|---|---|
| **Design** | Follows the GEDTECH reference closely (see `DESIGN_SYSTEM.md`). No other colour palette. Consistent on every page. |
| **Responsive** | Works on mobile (360 px+), tablet (768 px+) and desktop (1280 px+). No sideways scrolling. |
| **Images** | Every product has a real, matching photo. No empty boxes or placeholders. All image links tested. |
| **Performance** | Images use Next.js `<Image>` (auto-resized, lazy-loaded). Fonts loaded with `next/font`. |
| **Accessibility** | All images have `alt` text, buttons/links reachable with the keyboard, visible focus outline, form labels, readable colour contrast. |
| **SEO** | Every page has its own title and description (Next.js `metadata`). |
| **Code quality** | Reusable components, one component per file, no giant files, clear names, comments where useful. |
| **Security** | Supabase Row Level Security (RLS) on every table; secret keys only in `.env.local`, never committed to Git. |

---

## 8. Out of scope

- Real online payments (cards, JazzCash, Easypaisa). Checkout is **Cash on Delivery (demo)**.
- Real shipping, tracking or emails to customers.
- Multiple languages / currencies.
- Product reviews written by users (we show demo ratings; a reviews table is designed for later).

---

## 9. Build plan (step by step)

Each phase ends with you checking the result in the browser before we move on.

| Phase | What we build | Approval point |
|---|---|---|
| **0** | Documentation (these 5 files) | ✅ You review & approve the docs |
| **1** | Setup: fonts, colour tokens in `globals.css`, `next.config.mjs` image settings, install `lucide-react` | You see the new fonts/colours on a test page |
| **2** | Layout: Top bar, Header, Mobile menu, Footer | You check header/footer on desktop + mobile |
| **3** | Demo data files (`categories.js`, `products.js`) with verified images | You check the product list and photos |
| **4** | Home page sections | Review home page |
| **5** | Shop, Category, Search, Product detail pages | Review browsing |
| **6** | Cart (with saved cart) + Wishlist | Test adding/removing items |
| **7** | Supabase: create project, tables, security rules, upload demo data, login/register | You create the Supabase account; we connect it together |
| **8** | Checkout, order success, account & order history | Place a test order |
| **9** | Admin dashboard | Review admin |
| **10** | Polish: About, Contact, 404, responsive check, accessibility check, deploy to Vercel | Final review |

**Why local data first (Phase 3) and Supabase later (Phase 7)?** You can see and test the whole design quickly
without database setup. The data files use the *same shape* as the database tables, so switching to Supabase later
only changes where the data comes from, not the components.

---

## 10. Definition of done

The project is complete when:
- [ ] All "Must" pages exist and work on mobile, tablet and desktop.
- [ ] All 30 products show correct images, prices in PKR, discounts, stock and ratings.
- [ ] A user can register, log in, add to cart, check out and see the order in their history.
- [ ] Data comes from Supabase with RLS enabled.
- [ ] An admin can manage products and update order status.
- [ ] Design matches the reference and the docs.
- [ ] Code is on GitHub with clear commits; the site is deployed online.
