-- BSB Agency — Additive CMS & Lead Generation Extension
-- STATUS: BLUEPRINT ONLY — NOT APPLIED TO LIVE SUPABASE YET.
-- Run after inspecting live tables and applying 20261221_seo_cms_foundation.sql.

-- 1. Leads / Enquiries
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  business_name text,
  email text not null,
  phone text,
  required_service text not null,
  website_url text,
  project_requirements text not null,
  preferred_contact_method text default 'Email' check (preferred_contact_method in ('Email', 'Phone Call', 'Video Meeting')),
  source_pathname text,
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'proposal_sent', 'closed')),
  created_at timestamptz not null default now()
);

-- 2. Blog Posts (CMS)
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null,
  content_json jsonb not null default '[]'::jsonb,
  category text not null,
  tags text[] default '{}',
  featured_image_url text,
  featured_image_alt text,
  author_id uuid references public.seo_authors(id) on delete set null,
  seo_page_id uuid references public.seo_pages(id) on delete set null,
  status text not null default 'draft' check (status in ('draft', 'in_review', 'published', 'archived')),
  published_at timestamptz,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- 3. Case Studies (only verified, client-approved entries should be published)
create table if not exists public.case_studies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  summary text not null,
  challenge text,
  solution text,
  verified_outcomes jsonb default '[]'::jsonb,
  is_verified boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.leads enable row level security;
alter table public.blog_posts enable row level security;
alter table public.case_studies enable row level security;

-- Public can submit leads (INSERT only — NO public SELECT)
-- Prefer routing submissions through a rate-limited server endpoint in production.
create policy "Public can submit enquiries"
  on public.leads for insert
  with check (true);

create policy "Only service_role / admins read or update leads"
  on public.leads for select
  using (auth.role() = 'service_role');

-- Public reads ONLY published blog posts and verified case studies
create policy "Public can read published blog posts"
  on public.blog_posts for select
  using (status = 'published');

create policy "Public can read verified published case studies"
  on public.case_studies for select
  using (status = 'published' and is_verified = true);

create policy "Service role manages blog posts"
  on public.blog_posts for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

create policy "Service role manages case studies"
  on public.case_studies for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');
