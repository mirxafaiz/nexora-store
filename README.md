# NEXORA: Modern Technology. Smarter Living.

A full-stack e-commerce website for electronics and gadgets, built as a university portfolio project.
Customers can browse, search, add to cart, check out with Cash on Delivery and track their orders.
Admins manage products, stock, orders and contact messages from a dashboard.

> **Live demo:** _add your Vercel link here after deploying_
>
> NEXORA is a demo store: the brands are made up and orders are not delivered.

## Features

**Shop**
- Home page with hero slider, categories, featured products, new arrivals and best sellers
- Shop and category pages with filters (category, brand, price, rating, in stock) and sorting
- Product pages with gallery, specifications, stock level and related products
- Search, cart and wishlist (saved in the browser), free delivery from Rs 5,000

**Accounts and orders**
- Register, log in, log out, forgot / reset password (Supabase Auth)
- Profile page, order history with status
- Checkout with Cash on Delivery; prices and stock are checked in the database, never trusted from the browser

**Admin dashboard** (`/admin`, admins only)
- Revenue, orders, products and customers at a glance, plus low-stock alerts
- Add, edit, hide and delete products (changes show in the shop immediately)
- Update order status; cancelling an order puts the items back in stock
- Read and reply to messages from the Contact page

**Quality**
- Responsive on phones, tablets and desktops
- Accessible: labelled forms, alt text, keyboard navigation, skip link, visible focus
- SEO: page titles and descriptions, `sitemap.xml`, `robots.txt`, link previews
- Security: Row Level Security on every table, admin checks in both the website and the database

## Tech stack

| Part | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Server Actions, Cache Components) with React 19 |
| Styling | [Tailwind CSS 4](https://tailwindcss.com), fonts Orbitron and Montserrat |
| Database and login | [Supabase](https://supabase.com) (PostgreSQL, Auth, Row Level Security) |
| Icons | [Lucide](https://lucide.dev) |
| Hosting | [Vercel](https://vercel.com) |
| Photos | [Unsplash](https://unsplash.com) and [Pexels](https://pexels.com) |

## Run it on your computer

You need **Node.js 20.9 or newer** and a free **Supabase** account.

1. **Get the code and install packages**
   ```bash
   git clone https://github.com/<your-username>/my-store.git
   cd my-store
   npm install
   ```

2. **Create the database.** In a new Supabase project, open **SQL Editor** and run these files from the
   `supabase/` folder, **in this order**:
   1. `schema.sql`: tables and functions
   2. `policies.sql`: security rules
   3. `seed.sql`: 6 categories, 10 brands, 30 products
   4. `admin.sql`: admin dashboard helpers
   5. `contact.sql`: contact form messages

3. **Connect the website to Supabase.** Create a file called `.env.local` in the project folder:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```
   Both values are in Supabase under **Project Settings → API Keys**. Use the *publishable* key only.
   Never put the *secret* key in this project. `.env.local` is ignored by Git, so it is never uploaded.

4. **Start the website**
   ```bash
   npm run dev
   ```
   Open <http://localhost:3000>. (Without `.env.local` the shop still works using the demo data in `src/data/`.)

5. **Make yourself an admin.** Register on the website, then run this in the Supabase SQL Editor:
   ```sql
   update public.profiles set role = 'admin'
   where id = (select id from auth.users where email = 'you@example.com');
   ```
   Log in again and open <http://localhost:3000/admin>.

### Useful commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the website for development |
| `npm run build` | Build the production version (also checks for errors) |
| `npm run start` | Run the built version |
| `npm run lint` | Check the code style |

## Project structure

```
src/
  app/           Pages and routes (shop, product, cart, checkout, account, admin…), server actions
  components/    Reusable UI pieces, grouped by area (layout, product, cart, admin…)
  context/       Cart and wishlist state
  data/          Demo data (products, categories, brands)
  lib/           Helpers: data loading, formatting, Supabase clients, validation
  proxy.js       Keeps users logged in and protects private pages
supabase/        SQL files for the database
docs/            Brand guidelines, requirements, design system, structure and database docs
```

More detail is in the [`docs/`](docs) folder.

## Emails (password reset)

Supabase's built-in email service is for testing only: it sends **only to members of your Supabase team**
and about 2 emails per hour. That's why **"Confirm email" is turned off** in this demo, so anyone can register.
To send emails to everyone, add your own SMTP provider in Supabase under
**Authentication → Emails → SMTP Settings**.

## Credits

- Product and category photos from Unsplash and Pexels. Brand names are fictional.
- Design inspired by a gadget-store reference layout, with NEXORA's own branding.

Built by **Faiz** as a university portfolio project.
