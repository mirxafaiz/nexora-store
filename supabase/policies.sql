-- =====================================================================
-- NEXORA: permissions + Row Level Security rules   (run this file SECOND)
-- RLS = rules that decide who can read or change which rows.
-- =====================================================================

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
