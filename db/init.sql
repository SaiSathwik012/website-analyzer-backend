create extension if not exists pgcrypto;
create table if not exists websites (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  brand text,
  description text,
  enhanced_description text,
  created_at timestamptz default now()
);
create index if not exists idx_websites_url on websites(url);
