alter table public.orders
  add constraint orders_shipping_name_len check (char_length(shipping_name) between 2 and 80) not valid,
  add constraint orders_shipping_phone_len check (char_length(shipping_phone) between 10 and 20) not valid,
  add constraint orders_shipping_address_len check (char_length(shipping_address) between 6 and 300) not valid,
  add constraint orders_shipping_city_len check (char_length(shipping_city) between 2 and 80) not valid,
  add constraint orders_shipping_postal_code_len check (shipping_postal_code is null or char_length(shipping_postal_code) <= 10) not valid,
  add constraint orders_notes_len check (notes is null or char_length(notes) <= 300) not valid;

alter table public.order_items
  add constraint order_items_quantity_max check (quantity between 1 and 99) not valid;

create or replace function public.limit_orders()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.orders
      where user_id = new.user_id and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'Too many orders. Please try again later.';
  end if;
  return new;
end;
$$;

drop trigger if exists limit_orders on public.orders;
create trigger limit_orders before insert on public.orders
  for each row execute function public.limit_orders();

create or replace function public.limit_order_items()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.order_items where order_id = new.order_id) >= 50 then
    raise exception 'Too many items in one order.';
  end if;
  return new;
end;
$$;

drop trigger if exists limit_order_items on public.order_items;
create trigger limit_order_items before insert on public.order_items
  for each row execute function public.limit_order_items();

create index if not exists contact_messages_email_created_idx
  on public.contact_messages (lower(email), created_at);

create or replace function public.limit_contact_messages()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.contact_messages
      where lower(email) = lower(new.email) and created_at > now() - interval '1 hour') >= 3 then
    raise exception 'Too many messages. Please try again later.';
  end if;
  if (select count(*) from public.contact_messages
      where created_at > now() - interval '1 hour') >= 100 then
    raise exception 'Too many messages. Please try again later.';
  end if;
  return new;
end;
$$;

drop trigger if exists limit_contact_messages on public.contact_messages;
create trigger limit_contact_messages before insert on public.contact_messages
  for each row execute function public.limit_contact_messages();

revoke execute on function public.limit_orders() from public, anon, authenticated;
revoke execute on function public.limit_order_items() from public, anon, authenticated;
revoke execute on function public.limit_contact_messages() from public, anon, authenticated;
