-- =====================================================================
-- NEXORA: database tables + helper functions   (run this file FIRST)
-- Paste everything into Supabase > SQL Editor > New query > Run.
-- Explained in docs/DATABASE_SCHEMA.md
-- =====================================================================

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

-- ===== Helper functions & triggers =====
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
