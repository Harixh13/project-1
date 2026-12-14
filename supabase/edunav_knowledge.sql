create table public.edunav_knowledge (
 id uuid primary key default gen_random_uuid(),
 authority text not null check (authority in ('TNEA','MCC','TNPSC','TRB')),
 title text not null,
 excerpt text not null check (length(excerpt)<=2000),
 source_url text not null unique,
 retrieved_at timestamptz not null,
 approved boolean not null default false
);
alter table public.edunav_knowledge enable row level security;
revoke all on public.edunav_knowledge from public, anon, authenticated;
grant select on public.edunav_knowledge to anon, authenticated;
grant select, insert, update, delete on public.edunav_knowledge to service_role;
create policy approved_read on public.edunav_knowledge for select to anon, authenticated using (approved);
