-- ============================================================
--  NEXA PRO — إعداد Supabase (شغّله مرة واحدة: SQL Editor ← New query ← Run)
--  ⚠️ قبل التشغيل: غيّر admin@example.com في الدالة الأولى إلى بريد حساب المسؤول
--  الملف آمن لإعادة التشغيل أكثر من مرة.
-- ============================================================

-- 1) من هو المسؤول؟ (الحساب الوحيد الذي يستطيع الكتابة)
create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select lower(coalesce(auth.jwt() ->> 'email', '')) = lower('belaledoor25@gmail.com');
$$;

grant usage on schema public to anon, authenticated;

-- 2) محتوى الموقع (فريق، مشاريع، وظائف، نصوص…): القراءة للجميع والكتابة للمسؤول فقط
create table if not exists public.content (
  key        text primary key,
  value      jsonb not null default 'null'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.content enable row level security;
drop policy if exists "content read" on public.content;
drop policy if exists "content admin write" on public.content;
create policy "content read" on public.content
  for select to anon, authenticated using (true);
create policy "content admin write" on public.content
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.content to anon, authenticated;
grant insert, update, delete on public.content to authenticated;

-- 3) رسائل نموذج «تواصل معنا»: أي زائر يرسل فقط، والقراءة والحذف للمسؤول
create table if not exists public.messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 1 and 200),
  email      text not null check (char_length(email) <= 200),
  subject    text not null default '' check (char_length(subject) <= 200),
  message    text not null check (char_length(message) between 1 and 5000),
  read       boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists messages_created_idx on public.messages (created_at desc);
alter table public.messages enable row level security;
drop policy if exists "messages anyone can send" on public.messages;
drop policy if exists "messages admin" on public.messages;
create policy "messages anyone can send" on public.messages
  for insert to anon with check (read = false);
create policy "messages admin" on public.messages
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
revoke all on public.messages from anon;
grant insert (name, email, subject, message) on public.messages to anon;
grant select, update, delete on public.messages to authenticated;

-- 4) طلبات التوظيف: نفس الفكرة
create table if not exists public.applications (
  id         uuid primary key default gen_random_uuid(),
  job_id     text not null default '' check (char_length(job_id) <= 100),
  job_title  text not null default '' check (char_length(job_title) <= 300),
  name       text not null check (char_length(name) between 1 and 200),
  email      text not null check (char_length(email) <= 200),
  link       text not null default '' check (char_length(link) <= 500),
  note       text not null default '' check (char_length(note) <= 3000),
  read       boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists applications_created_idx on public.applications (created_at desc);
alter table public.applications enable row level security;
drop policy if exists "applications anyone can send" on public.applications;
drop policy if exists "applications admin" on public.applications;
create policy "applications anyone can send" on public.applications
  for insert to anon with check (read = false);
create policy "applications admin" on public.applications
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
revoke all on public.applications from anon;
grant insert (job_id, job_title, name, email, link, note) on public.applications to anon;
grant select, update, delete on public.applications to authenticated;

-- 5) مستودع الصور (عام للقراءة، الرفع والحذف للمسؤول فقط)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-images', 'site-images', true, 5242880,
        array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'])
on conflict (id) do update
  set public = true,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "site-images admin select" on storage.objects;
drop policy if exists "site-images admin insert" on storage.objects;
drop policy if exists "site-images admin update" on storage.objects;
drop policy if exists "site-images admin delete" on storage.objects;
create policy "site-images admin select" on storage.objects
  for select to authenticated using (bucket_id = 'site-images' and public.is_admin());
create policy "site-images admin insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'site-images' and public.is_admin());
create policy "site-images admin update" on storage.objects
  for update to authenticated using (bucket_id = 'site-images' and public.is_admin());
create policy "site-images admin delete" on storage.objects
  for delete to authenticated using (bucket_id = 'site-images' and public.is_admin());
