-- =====================================================================
-- NEXORA: admin dashboard helpers   (run this file FOURTH, after seed.sql)
-- Paste everything into Supabase > SQL Editor > New query > Run.
--
-- Both functions run with the permissions of the person calling them
-- ("security invoker"), so the Row Level Security rules in policies.sql
-- still apply. They also check is_admin() first, so customers get an error.
-- =====================================================================

-- 1) Admins may change ONLY the status of an order (never totals or addresses).
revoke update on public.orders from authenticated;
grant update (status) on public.orders to authenticated;

-- 2) Create or update a product together with its photos, in one step.
--    If anything fails, nothing is saved (no half-saved products).
--    p_id:      null = new product, otherwise the product to update
--    p_product: {"name","slug","short_description","description","highlights":[...],
--                "specs":[["Label","Value"],...],"category_id","brand_id","price",
--                "discount_price","stock_quantity","is_featured","is_active"}
--    p_images:  [{"url": "...", "alt": "..."}, ...]   (first one = main photo)
create function public.admin_save_product(p_id uuid, p_product jsonb, p_images jsonb)
returns uuid language plpgsql security invoker set search_path = public as $$
declare
  v_id uuid;
begin
  if not public.is_admin() then
    raise exception 'Admins only';
  end if;
  if jsonb_array_length(p_images) = 0 then
    raise exception 'At least one image is required';
  end if;

  if p_id is null then
    insert into public.products (name, slug, short_description, description, highlights, specs,
                                 category_id, brand_id, price, discount_price, stock_quantity,
                                 is_featured, is_active)
    values (p_product->>'name', p_product->>'slug', p_product->>'short_description',
            p_product->>'description',
            array(select jsonb_array_elements_text(p_product->'highlights')),
            p_product->'specs',
            (p_product->>'category_id')::uuid, (p_product->>'brand_id')::uuid,
            (p_product->>'price')::int, (p_product->>'discount_price')::int,
            (p_product->>'stock_quantity')::int,
            (p_product->>'is_featured')::boolean, (p_product->>'is_active')::boolean)
    returning id into v_id;
  else
    update public.products set
      name              = p_product->>'name',
      short_description = p_product->>'short_description',
      description       = p_product->>'description',
      highlights        = array(select jsonb_array_elements_text(p_product->'highlights')),
      specs             = p_product->'specs',
      category_id       = (p_product->>'category_id')::uuid,
      brand_id          = (p_product->>'brand_id')::uuid,
      price             = (p_product->>'price')::int,
      discount_price    = (p_product->>'discount_price')::int,
      stock_quantity    = (p_product->>'stock_quantity')::int,
      is_featured       = (p_product->>'is_featured')::boolean,
      is_active         = (p_product->>'is_active')::boolean,
      updated_at        = now()
    where id = p_id
    returning id into v_id;

    if v_id is null then
      raise exception 'Product not found';
    end if;
    delete from public.product_images where product_id = v_id;
  end if;

  insert into public.product_images (product_id, url, alt_text, sort_order)
  select v_id, img->>'url', img->>'alt', (ord - 1)::int
  from jsonb_array_elements(p_images) with ordinality as t(img, ord);

  return v_id;
end;
$$;

-- 3) Change an order's status. Cancelling puts the items back in stock.
create function public.admin_update_order_status(p_order_id uuid, p_status text)
returns void language plpgsql security invoker set search_path = public as $$
declare
  v_old text;
begin
  if not public.is_admin() then
    raise exception 'Admins only';
  end if;

  select status into v_old from public.orders where id = p_order_id for update;
  if not found then
    raise exception 'Order not found';
  end if;
  if v_old = p_status then
    return;
  end if;
  if v_old = 'cancelled' then
    raise exception 'Cancelled orders cannot be changed';
  end if;
  if v_old = 'delivered' and p_status = 'cancelled' then
    raise exception 'Delivered orders cannot be cancelled';
  end if;

  if p_status = 'cancelled' then
    update public.products p
    set stock_quantity = p.stock_quantity + s.qty, updated_at = now()
    from (select product_id, sum(quantity)::int as qty
          from public.order_items
          where order_id = p_order_id and product_id is not null
          group by product_id) s
    where p.id = s.product_id;
  end if;

  update public.orders set status = p_status where id = p_order_id;
end;
$$;

-- Only logged-in users may call them (and the functions then check for admin).
revoke execute on function public.admin_save_product(uuid, jsonb, jsonb) from public, anon;
grant  execute on function public.admin_save_product(uuid, jsonb, jsonb) to authenticated;
revoke execute on function public.admin_update_order_status(uuid, text) from public, anon;
grant  execute on function public.admin_update_order_status(uuid, text) to authenticated;
