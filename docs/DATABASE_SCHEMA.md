# NEXORA — Database Schema (Supabase / PostgreSQL)

> **What this document is for:** It designs the database before we build it: which tables exist, what
> columns each has, how tables connect, and the security rules that protect the data.
> In Phase 7 we will copy the SQL below into Supabase's SQL Editor.

---

## 1. Simple explanation first

- **Supabase** gives us a **PostgreSQL database** (tables, like spreadsheets with strict rules), **Auth** (sign up / log in), and **Storage** (files).
- A **table** is like a sheet; a **row** is one item (one product); a **column** is one field (price).
- A **primary key (PK)** is a unique ID for each row. We use `uuid` (a long random ID).
- A **foreign key (FK)** links rows between tables (a product *belongs to* a category).
- **Row Level Security (RLS)** = rules saying *who* can read or change *which* rows. With RLS on, a customer can only see **their own** orders even though the database key is public.

### Money rule
Prices are stored as **whole rupees** in an `integer` column (`12499` = Rs 12,499). PKR prices have no paisa
in practice, and whole numbers avoid rounding errors.

---

## 2. Tables overview

```
auth.users (managed by Supabase)
     │ 1:1
     ▼
 profiles ─────────────┬──────────────┬──────────────┐
                       │ 1:N          │ 1:N          │ 1:N
                       ▼              ▼              ▼
                    orders     wishlist_items     reviews
                       │ 1:N          │              │
                       ▼              │              │
                  order_items         │              │
                       │ N:1          │ N:1          │ N:1
                       ▼              ▼              ▼
 categories ──1:N──► products ◄──N:1── brands
                       │ 1:N
                       ▼
                 product_images
```

| Table | Stores | Who can read | Who can change |
|---|---|---|---|
| `categories` | The 6 categories | Everyone | Admin |
| `brands` | The 10 made-up brands (Auralyn, Voltrix, Nyxon…) | Everyone | Admin |
| `products` | The 30 products | Everyone | Admin |
| `product_images` | 1–3 images per product | Everyone | Admin |
| `profiles` | Extra user info (name, phone, role) | Owner, Admin | Owner (name/phone only) |
| `orders` | One row per order | Owner, Admin | Created via `place_order()`; status changed by Admin via `admin_update_order_status()` |
| `order_items` | Products inside each order | Owner, Admin | Created via `place_order()` |
| `contact_messages` | Messages from the Contact page | Admin | Anyone can send |
| `wishlist_items` | Saved products per user | Owner | Owner |
| `reviews` | User reviews *(future, not built now)* | Everyone | Owner |

**The cart is not a table.** It lives in the browser (`localStorage`) so guests can shop without an account.
It becomes an order only at checkout.

---

## 3. Table details

### 3.1 `categories`
| Column | Type | Rules | Example |
|---|---|---|---|
| `id` | uuid | PK, auto | — |
| `name` | text | required | Audio Devices |
| `slug` | text | required, unique | audio-devices |
| `description` | text | optional | Headphones, earbuds and speakers |
| `image_url` | text | optional | https://images.unsplash.com/… |
| `image_alt` | text | optional | Black wireless headphones on a yellow background |
| `sort_order` | int | default 0 | 1 |
| `created_at` | timestamptz | default now() | — |

### 3.2 `brands`
| Column | Type | Rules |
|---|---|---|
| `id` | uuid | PK |
| `name` | text | required, unique |
| `slug` | text | required, unique |
| `created_at` | timestamptz | default now() |

### 3.3 `products`
| Column | Type | Rules | Example |
|---|---|---|---|
| `id` | uuid | PK | — |
| `name` | text | required | Studio ANC Wireless Headphones |
| `slug` | text | required, unique | auralyn-studio-anc-wireless-headphones |
| `short_description` | text | required | Industry-leading noise cancelling… |
| `description` | text | required | Full paragraph(s) |
| `highlights` | text[] | list of 3–5 benefit points | {"30-hour battery", …} |
| `specs` | jsonb | ordered list of [label, value] pairs (a list keeps the order; a jsonb object would not) | [["Battery", "30 hours"], ["Weight", "250 g"]] |
| `category_id` | uuid | FK → categories, required | — |
| `brand_id` | uuid | FK → brands, required | — |
| `price` | int | required, > 0 | 109999 |
| `discount_price` | int | optional, must be < price | 99999 |
| `stock_quantity` | int | ≥ 0, default 0 | 14 |
| `rating` | numeric(2,1) | 0–5 (demo value) | 4.8 |
| `review_count` | int | ≥ 0 (demo value) | 412 |
| `is_featured` | boolean | default false | true |
| `is_active` | boolean | default true (hide without deleting) | true |
| `created_at` / `updated_at` | timestamptz | default now() | — |

### 3.4 `product_images`
| Column | Type | Rules |
|---|---|---|
| `id` | uuid | PK |
| `product_id` | uuid | FK → products, **deleted together with the product** |
| `url` | text | required |
| `alt_text` | text | required |
| `sort_order` | int | 0 = main image |

### 3.5 `profiles`
| Column | Type | Rules |
|---|---|---|
| `id` | uuid | PK **and** FK → `auth.users.id` (same ID as the login account) |
| `full_name` | text | optional |
| `phone` | text | optional |
| `role` | text | `'customer'` (default) or `'admin'` |
| `created_at` | timestamptz | default now() |

A profile row is **created automatically** when someone signs up (database trigger below).

### 3.6 `orders`
| Column | Type | Rules | Example |
|---|---|---|---|
| `id` | uuid | PK | — |
| `order_number` | bigint | auto-increasing from 1001, shown as `NX-1001` | 1001 |
| `user_id` | uuid | FK → profiles | — |
| `status` | text | pending / processing / shipped / delivered / cancelled | pending |
| `subtotal` | int | ≥ 0 | 31999 |
| `shipping_fee` | int | ≥ 0 (0 if subtotal ≥ 5,000, else 250) | 0 |
| `total` | int | subtotal + shipping_fee | 31999 |
| `payment_method` | text | `'cod'` only (demo) | cod |
| `shipping_name`, `shipping_phone`, `shipping_address`, `shipping_city`, `shipping_postal_code` | text | required (postal code optional) | — |
| `notes` | text | optional | — |
| `created_at` | timestamptz | default now() | — |

### 3.7 `order_items`
| Column | Type | Rules |
|---|---|---|
| `id` | uuid | PK |
| `order_id` | uuid | FK → orders, deleted with the order |
| `product_id` | uuid | FK → products, set to empty if the product is deleted later |
| `product_name` | text | **copy** of the name at time of purchase |
| `product_image` | text | **copy** of the main image URL |
| `unit_price` | int | **copy** of the price paid |
| `quantity` | int | ≥ 1 |
| `line_total` | int | unit_price × quantity |

> **Why copies?** If a product's price changes next month, old orders must still show what the customer
> actually paid. This is called a *snapshot*.

### 3.8 `wishlist_items`
| Column | Type | Rules |
|---|---|---|
| `user_id` | uuid | FK → profiles |
| `product_id` | uuid | FK → products |
| `created_at` | timestamptz | default now() |
| PK = (`user_id`, `product_id`) so the same product can't be saved twice |

### 3.9 `reviews` (future, not built in this project)
| Column | Type | Rules |
|---|---|---|
| `id` | uuid | PK |
| `product_id` | uuid | FK → products |
| `user_id` | uuid | FK → profiles |
| `rating` | int | 1–5 |
| `comment` | text | optional |
| `created_at` | timestamptz | default now() |
| unique (`product_id`, `user_id`): one review per user per product |

---

## 4. Placing an order safely: `place_order()`

The browser must **never** decide prices or totals (a user could edit them). So checkout calls one database
function that:

1. Checks the user is logged in.
2. Looks up the **real** price of each product from the database.
3. Checks there is enough stock.
4. Creates the order + order items.
5. Reduces stock.
6. Calculates shipping and total.

All of this happens in **one transaction**: either everything succeeds, or nothing is saved.

---

## 5. SQL (to run in Supabase in Phase 7)

### 5.1 Tables — `supabase/schema.sql`

```sql
-- ===== Catalogue =====
create table public.categories (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  slug        text not null unique,
  description text,
  image_url   text,
  image_alt   text,
  sort_order  int  not null default 0,
  created_at  timestamptz not null default now()
);

create table public.brands (
  id         uuid primary key default gen_random_uuid(),
  name       text not null unique,
  slug       text not null unique,
  created_at timestamptz not null default now()
);

create table public.products (
  id                uuid primary key default gen_random_uuid(),
  name              text not null,
  slug              text not null unique,
  short_description text not null,
  description       text not null,
  highlights        text[] not null default '{}',
  specs             jsonb  not null default '{}'::jsonb,
  category_id       uuid not null references public.categories(id),
  brand_id          uuid not null references public.brands(id),
  price             int  not null check (price > 0),
  discount_price    int  check (discount_price > 0 and discount_price < price),
  stock_quantity    int  not null default 0 check (stock_quantity >= 0),
  rating            numeric(2,1) not null default 0 check (rating between 0 and 5),
  review_count      int  not null default 0 check (review_count >= 0),
  is_featured       boolean not null default false,
  is_active         boolean not null default true,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);
create index on public.products (category_id);
create index on public.products (brand_id);

create table public.product_images (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  url        text not null,
  alt_text   text not null,
  sort_order int  not null default 0
);
create index on public.product_images (product_id);

-- ===== Users =====
create table public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  full_name  text,
  phone      text,
  role       text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

-- ===== Orders =====
create table public.orders (
  id                   uuid primary key default gen_random_uuid(),
  order_number         bigint generated always as identity (start with 1001) unique,
  user_id              uuid not null references public.profiles(id),
  status               text not null default 'pending'
                       check (status in ('pending','processing','shipped','delivered','cancelled')),
  subtotal             int not null default 0 check (subtotal >= 0),
  shipping_fee         int not null default 0 check (shipping_fee >= 0),
  total                int not null default 0 check (total >= 0),
  payment_method       text not null default 'cod' check (payment_method = 'cod'),
  shipping_name        text not null,
  shipping_phone       text not null,
  shipping_address     text not null,
  shipping_city        text not null,
  shipping_postal_code text,
  notes                text,
  created_at           timestamptz not null default now()
);
create index on public.orders (user_id);

create table public.order_items (
  id            uuid primary key default gen_random_uuid(),
  order_id      uuid not null references public.orders(id) on delete cascade,
  product_id    uuid references public.products(id) on delete set null,
  product_name  text not null,
  product_image text,
  unit_price    int not null check (unit_price >= 0),
  quantity      int not null check (quantity >= 1),
  line_total    int not null check (line_total >= 0)
);
create index on public.order_items (order_id);

-- ===== Wishlist & reviews =====
create table public.wishlist_items (
  user_id    uuid not null references public.profiles(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, product_id)
);

create table public.reviews (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  rating     int  not null check (rating between 1 and 5),
  comment    text,
  created_at timestamptz not null default now(),
  unique (product_id, user_id)
);
```

### 5.2 Helper functions & triggers

```sql
-- Create a profile automatically when a user signs up
create function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Is the current user an admin?
create function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- Place an order safely (prices & stock checked in the database)
-- p_items:    [{"product_id": "uuid", "quantity": 2}, ...]
-- p_shipping: {"name": "...", "phone": "...", "address": "...", "city": "...", "postal_code": "...", "notes": "..."}
create function public.place_order(p_items jsonb, p_shipping jsonb)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_order_id uuid;
  v_item     jsonb;
  v_product  public.products%rowtype;
  v_qty      int;
  v_unit     int;
  v_subtotal int := 0;
  v_shipping int;
begin
  if auth.uid() is null then
    raise exception 'You must be logged in to place an order';
  end if;
  if jsonb_array_length(p_items) = 0 then
    raise exception 'Cart is empty';
  end if;

  insert into public.orders (user_id, shipping_name, shipping_phone, shipping_address,
                             shipping_city, shipping_postal_code, notes)
  values (auth.uid(), p_shipping->>'name', p_shipping->>'phone', p_shipping->>'address',
          p_shipping->>'city', p_shipping->>'postal_code', p_shipping->>'notes')
  returning id into v_order_id;

  for v_item in select * from jsonb_array_elements(p_items) loop
    v_qty := (v_item->>'quantity')::int;

    select * into v_product from public.products
    where id = (v_item->>'product_id')::uuid and is_active
    for update;                                   -- lock the row while we change stock

    if not found then
      raise exception 'Product not found';
    end if;
    if v_qty is null or v_qty < 1 or v_product.stock_quantity < v_qty then
      raise exception 'Not enough stock for %', v_product.name;
    end if;

    v_unit := coalesce(v_product.discount_price, v_product.price);

    insert into public.order_items (order_id, product_id, product_name, product_image,
                                    unit_price, quantity, line_total)
    values (v_order_id, v_product.id, v_product.name,
            (select url from public.product_images
              where product_id = v_product.id order by sort_order limit 1),
            v_unit, v_qty, v_unit * v_qty);

    update public.products
    set stock_quantity = stock_quantity - v_qty, updated_at = now()
    where id = v_product.id;

    v_subtotal := v_subtotal + v_unit * v_qty;
  end loop;

  v_shipping := case when v_subtotal >= 5000 then 0 else 250 end;

  update public.orders
  set subtotal = v_subtotal, shipping_fee = v_shipping, total = v_subtotal + v_shipping
  where id = v_order_id;

  return v_order_id;
end;
$$;
```

### 5.3 Security rules (RLS) — `supabase/policies.sql`

```sql
-- Newer Supabase projects do not give the website roles access to new tables
-- automatically, so we grant it here. RLS policies below still decide WHICH rows.
grant usage on schema public to anon, authenticated;
grant select on public.categories, public.brands, public.products, public.product_images, public.reviews
  to anon, authenticated;
grant insert, update, delete on public.categories, public.brands, public.products, public.product_images
  to authenticated;                       -- only admins pass the RLS check
grant select on public.profiles, public.orders, public.order_items to authenticated;
grant update on public.orders to authenticated;   -- only admins pass the RLS check
grant select, insert, delete on public.wishlist_items to authenticated;
grant insert, delete on public.reviews to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- Turn RLS on for every table
alter table public.categories     enable row level security;
alter table public.brands         enable row level security;
alter table public.products       enable row level security;
alter table public.product_images enable row level security;
alter table public.profiles       enable row level security;
alter table public.orders         enable row level security;
alter table public.order_items    enable row level security;
alter table public.wishlist_items enable row level security;
alter table public.reviews        enable row level security;

-- Catalogue: everyone can read, only admins can change
create policy "Public read categories" on public.categories for select using (true);
create policy "Admin manage categories" on public.categories for all
  using (public.is_admin()) with check (public.is_admin());

create policy "Public read brands" on public.brands for select using (true);
create policy "Admin manage brands" on public.brands for all
  using (public.is_admin()) with check (public.is_admin());

create policy "Public read active products" on public.products for select
  using (is_active or public.is_admin());
create policy "Admin manage products" on public.products for all
  using (public.is_admin()) with check (public.is_admin());

create policy "Public read product images" on public.product_images for select using (true);
create policy "Admin manage product images" on public.product_images for all
  using (public.is_admin()) with check (public.is_admin());

-- Profiles: users see/edit their own; admins see all
create policy "Read own profile" on public.profiles for select
  using (id = auth.uid() or public.is_admin());
create policy "Update own profile" on public.profiles for update
  using (id = auth.uid()) with check (id = auth.uid());
-- Users may only change name & phone, never their own role
revoke update on public.profiles from authenticated;
grant update (full_name, phone) on public.profiles to authenticated;

-- Orders: users read their own; created only through place_order(); admins update status
create policy "Read own orders" on public.orders for select
  using (user_id = auth.uid() or public.is_admin());
create policy "Admin update orders" on public.orders for update
  using (public.is_admin()) with check (public.is_admin());

create policy "Read own order items" on public.order_items for select
  using (exists (select 1 from public.orders o
                 where o.id = order_id and (o.user_id = auth.uid() or public.is_admin())));

-- Wishlist: each user manages only their own
create policy "Manage own wishlist" on public.wishlist_items for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Reviews: everyone reads, users write/delete their own
create policy "Public read reviews" on public.reviews for select using (true);
create policy "Write own review" on public.reviews for insert with check (user_id = auth.uid());
create policy "Delete own review" on public.reviews for delete using (user_id = auth.uid());

-- Only logged-in users may call place_order
revoke execute on function public.place_order(jsonb, jsonb) from public, anon;
grant  execute on function public.place_order(jsonb, jsonb) to authenticated;
```

### 5.4 Seed data — `supabase/seed.sql`
Generated from `src/data/categories.js`, `brands.js` and `products.js`, so the website and the
database contain exactly the same 6 categories, 10 brands and 30 products. Run it THIRD.

### 5.4b Admin helpers — `supabase/admin.sql` (Phase 9, run FOURTH)
- Admins may change **only the `status`** column of an order (never totals or addresses).
- `admin_save_product(p_id, p_product, p_images)`: adds or updates a product **and** its photos in
  one all-or-nothing step. `p_id = null` means "new product". Specs are sent as ordered pairs.
- `admin_update_order_status(p_order_id, p_status)`: changes the status. Cancelling puts the items
  back in stock. Cancelled orders are locked, and delivered orders can't be cancelled.
- Both run as the calling user (`security invoker`), check `is_admin()` first, and are not callable
  by logged-out visitors.

### 5.4c Contact messages — `supabase/contact.sql` (Phase 10, run FIFTH)
Table `contact_messages` (name, email, subject, message, optional `user_id`, `created_at`) for the
Contact page form. Anyone may **insert** (a logged-in user can only attach their own id);
only admins may **read** and **delete** (shown in `/admin/messages`). Length checks live in the table.

### 5.5 Making yourself admin
After registering on the site, run once in the SQL Editor:

```sql
update public.profiles set role = 'admin'
where id = (select id from auth.users where email = 'your-email@example.com');
```

---

## 6. How the website reads data

| Need | Code (later) |
|---|---|
| All products of a category | `supabase.from('products').select('*, brands(name), product_images(url, alt_text, sort_order)').eq('category_id', id)` |
| One product by slug | `.eq('slug', slug).single()` |
| Featured products | `.eq('is_featured', true)` |
| Place order | `supabase.rpc('place_order', { p_items, p_shipping })` |
| My orders | `supabase.from('orders').select('*, order_items(*)').order('created_at', { ascending: false })` (RLS returns only yours) |

All of these will live in `src/lib/products.js` and similar helpers, so pages never talk to Supabase directly.
