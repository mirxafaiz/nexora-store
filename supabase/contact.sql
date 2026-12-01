-- =====================================================================
-- NEXORA: contact form messages   (run this file FIFTH, after admin.sql)
-- Paste everything into Supabase > SQL Editor > New query > Run.
-- Anyone can SEND a message; only admins can READ or DELETE them.
-- =====================================================================

create table public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 2 and 80),
  email      text not null check (char_length(email) between 5 and 120 and email like '%_@_%._%'),
  subject    text not null check (char_length(subject) between 3 and 120),
  message    text not null check (char_length(message) between 10 and 2000),
  user_id    uuid references public.profiles(id) on delete set null,   -- filled in when a logged-in user sends it
  created_at timestamptz not null default now()
);

grant insert on public.contact_messages to anon, authenticated;
grant select, delete on public.contact_messages to authenticated;   -- only admins pass the RLS check

alter table public.contact_messages enable row level security;

-- Visitors may send a message. A logged-in user can only attach their OWN id (or none).
create policy "Anyone can send a message" on public.contact_messages for insert
  with check (user_id is null or user_id = auth.uid());

create policy "Admins read messages" on public.contact_messages for select
  using (public.is_admin());

create policy "Admins delete messages" on public.contact_messages for delete
  using (public.is_admin());
