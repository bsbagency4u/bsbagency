-- BSB Agency — Additive SEO CMS & Audit Foundation
-- STATUS: BLUEPRINT ONLY — NOT APPLIED TO LIVE SUPABASE YET.
-- Before applying: inspect existing tables, auth roles, and RLS policies
-- on https://dynxhcyvvukfssjuprqx.supabase.co to avoid duplicates.

create extension if not exists "pgcrypto";

-- 1. Verified Authors for E-E-A-T Content Attribution
create table if not exists public.seo_authors (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  full_name text not null,
  role_title text not null,
  bio text,
  credentials text,
  avatar_url text,
  same_as_urls text[] default '{}',
  is_verified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Page-Level SEO Metadata Registry
create table if not exists public.seo_pages (
  id uuid primary key default gen_random_uuid(),
  pathname text not null unique,
  seo_title text not null,
  meta_description text not null,
  canonical_url text,
  robots_index boolean not null default true,
  robots_follow boolean not null default true,
  include_in_sitemap boolean not null default true,
  og_title text,
  og_description text,
  og_image_url text,
  twitter_card text not null default 'summary_large_image',
  focus_keyword text,
  secondary_keywords text[] default '{}',
  market_scope text check (market_scope in ('international', 'national_india', 'local_varanasi')),
  search_intent text check (search_intent in ('commercial', 'transactional', 'informational', 'navigational')),
  schema_type text default 'WebPage',
  structured_data_json jsonb,
  breadcrumb_title text,
  author_id uuid references public.seo_authors(id) on delete set null,
  published_at timestamptz,
  content_updated_at timestamptz, -- Only update upon genuine substantive content changes
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. SEO Audit & Health Run History
create table if not exists public.seo_audit_runs (
  id uuid primary key default gen_random_uuid(),
  run_source text not null check (run_source in ('build_script', 'lighthouse_ci', 'gsc_sync', 'manual_review')),
  overall_status text not null check (overall_status in ('Passed', 'Needs Attention', 'Failed', 'Not Configured', 'Data Unavailable')),
  summary jsonb not null default '{}'::jsonb,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.seo_authors enable row level security;
alter table public.seo_pages enable row level security;
alter table public.seo_audit_runs enable row level security;

-- Public read policies (non-sensitive published metadata only)
create policy "Public can read verified authors"
  on public.seo_authors for select
  using (is_verified = true);

create policy "Public can read indexable page SEO metadata"
  on public.seo_pages for select
  using (robots_index = true);

-- Admin write policies: tighten to your actual admin role/claim once auth schema is inspected.
-- Do NOT allow anonymous writes.
create policy "Authenticated admins manage seo_authors"
  on public.seo_authors for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

create policy "Authenticated admins manage seo_pages"
  on public.seo_pages for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

create policy "Authenticated admins manage seo_audit_runs"
  on public.seo_audit_runs for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');
