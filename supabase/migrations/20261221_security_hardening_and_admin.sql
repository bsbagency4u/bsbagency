-- BSB Agency — Phase 2 Migration Audit & Security Hardening
-- STATUS: BLUEPRINT ONLY — NOT APPLIED TO LIVE SUPABASE YET.
-- Execution Order:
--   1. Inspect live tables/RLS on https://dynxhcyvvukfssjuprqx.supabase.co
--   2. 20261221_seo_cms_foundation.sql
--   3. 20261221_cms_leads_extension.sql
--   4. 20261221_security_hardening_and_admin.sql  (this file)
--
-- Fixes identified in migration review:
--   - Removes unsafe anonymous INSERT policy on public.leads (forces server-side POST /api/leads)
--   - Adds public.admin_users allowlist + public.is_admin() SECURITY DEFINER helper
--   - Adds duplicate canonical URL protection on public.seo_pages
--   - Adds submission_hash for lead duplicate detection
--   - Adds performance indexes & updated_at trigger across mutable tables
--   - Adds explicit UPDATE/DELETE RLS policies for admins on public.leads

-- 1. Admin allowlist (strict authorization — never rely on noindex or client flags)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'admin' check (role in ('owner', 'admin', 'editor')),
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

drop policy if exists "Admins can view own admin record" on public.admin_users;
create policy "Admins can view own admin record"
  on public.admin_users for select
  using (auth.uid() = user_id or auth.role() = 'service_role');

drop policy if exists "Only service_role manages admin_users" on public.admin_users;
create policy "Only service_role manages admin_users"
  on public.admin_users for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

-- Helper function for RLS policies
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

-- 2. Shared updated_at trigger function
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 3. Tighten public.leads: disable anonymous direct inserts; add dedupe + IP metadata columns
drop policy if exists "Public can submit enquiries" on public.leads;
drop policy if exists "Only service_role / admins read or update leads" on public.leads;

alter table public.leads
  add column if not exists submission_hash text,
  add column if not exists client_ip_hash text,
  add column if not exists updated_at timestamptz not null default now();

drop policy if exists "Only admins or service_role read leads" on public.leads;
create policy "Only admins or service_role read leads"
  on public.leads for select
  using (public.is_admin() or auth.role() = 'service_role');

drop policy if exists "Only service_role inserts leads" on public.leads;
create policy "Only service_role inserts leads"
  on public.leads for insert
  with check (auth.role() = 'service_role');

drop policy if exists "Only admins or service_role update leads" on public.leads;
create policy "Only admins or service_role update leads"
  on public.leads for update
  using (public.is_admin() or auth.role() = 'service_role')
  with check (public.is_admin() or auth.role() = 'service_role');

drop policy if exists "Only admins or service_role delete leads" on public.leads;
create policy "Only admins or service_role delete leads"
  on public.leads for delete
  using (public.is_admin() or auth.role() = 'service_role');

-- 4. Grant authenticated admins access to CMS tables (alongside service_role)
drop policy if exists "Authenticated admins manage seo_authors" on public.seo_authors;
create policy "Authenticated admins manage seo_authors"
  on public.seo_authors for all
  using (public.is_admin() or auth.role() = 'service_role')
  with check (public.is_admin() or auth.role() = 'service_role');

drop policy if exists "Authenticated admins manage seo_pages" on public.seo_pages;
create policy "Authenticated admins manage seo_pages"
  on public.seo_pages for all
  using (public.is_admin() or auth.role() = 'service_role')
  with check (public.is_admin() or auth.role() = 'service_role');

drop policy if exists "Authenticated admins manage seo_audit_runs" on public.seo_audit_runs;
create policy "Authenticated admins manage seo_audit_runs"
  on public.seo_audit_runs for all
  using (public.is_admin() or auth.role() = 'service_role')
  with check (public.is_admin() or auth.role() = 'service_role');

drop policy if exists "Service role manages blog posts" on public.blog_posts;
create policy "Admins or service_role manage blog posts"
  on public.blog_posts for all
  using (public.is_admin() or auth.role() = 'service_role')
  with check (public.is_admin() or auth.role() = 'service_role');

drop policy if exists "Service role manages case studies" on public.case_studies;
create policy "Admins or service_role manage case studies"
  on public.case_studies for all
  using (public.is_admin() or auth.role() = 'service_role')
  with check (public.is_admin() or auth.role() = 'service_role');

-- 5. Indexes & duplicate canonical URL guard
create index if not exists idx_seo_pages_robots_index on public.seo_pages(robots_index);
create unique index if not exists idx_seo_pages_canonical_unique
  on public.seo_pages(canonical_url)
  where canonical_url is not null and robots_index = true;

create index if not exists idx_blog_posts_status_published
  on public.blog_posts(status, published_at desc);

create index if not exists idx_case_studies_verified_status
  on public.case_studies(is_verified, status);

create index if not exists idx_leads_created_status
  on public.leads(created_at desc, status);

create index if not exists idx_leads_submission_hash
  on public.leads(submission_hash, created_at desc)
  where submission_hash is not null;

-- 6. updated_at triggers
drop trigger if exists trg_seo_authors_updated_at on public.seo_authors;
create trigger trg_seo_authors_updated_at
  before update on public.seo_authors
  for each row execute function public.set_updated_at();

drop trigger if exists trg_seo_pages_updated_at on public.seo_pages;
create trigger trg_seo_pages_updated_at
  before update on public.seo_pages
  for each row execute function public.set_updated_at();

drop trigger if exists trg_blog_posts_updated_at on public.blog_posts;
create trigger trg_blog_posts_updated_at
  before update on public.blog_posts
  for each row execute function public.set_updated_at();

drop trigger if exists trg_case_studies_updated_at on public.case_studies;
create trigger trg_case_studies_updated_at
  before update on public.case_studies
  for each row execute function public.set_updated_at();

drop trigger if exists trg_leads_updated_at on public.leads;
create trigger trg_leads_updated_at
  before update on public.leads
  for each row execute function public.set_updated_at();
