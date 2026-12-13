begin;
create table public.bgwt_enquiries (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 name text not null, brand text not null, email text not null,
 preference text not null check (preference in ('Email','Phone')),
 phone text, website text, businesstype text,
 services text not null, objectives text not null, budget text not null, details text not null
);
alter table public.bgwt_enquiries enable row level security;
revoke all on public.bgwt_enquiries from public, anon, authenticated;
grant insert on public.bgwt_enquiries to service_role;
commit;
