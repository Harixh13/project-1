create extension if not exists pg_cron;
create table public.edunav_ingestion_queue (
 id bigint generated always as identity primary key,
 authority text not null check(authority in ('MCC','TNPSC','TNEA','TRB')),
 scheduled_day date not null,
 status text not null default 'pending' check(status in ('pending','running','done','failed')),
 created_at timestamptz not null default now(),
 unique(authority,scheduled_day)
);
alter table public.edunav_ingestion_queue enable row level security;
revoke all on public.edunav_ingestion_queue from public,anon,authenticated;
grant select,update on public.edunav_ingestion_queue to service_role;
select cron.schedule('edunav-dev-queue-daily','23 1 * * *',$job$
insert into public.edunav_ingestion_queue(authority,scheduled_day)
select a,(now() at time zone 'UTC')::date from unnest(array['MCC','TNPSC','TNEA','TRB']) a
on conflict do nothing
$job$);
create function public.edunav_stage_document(p_authority text,p_url text,p_title text,p_excerpt text,p_hash text)
returns void language sql security invoker set search_path='' as $$
insert into public.edunav_knowledge(authority,source_url,title,excerpt,content_hash,retrieved_at,last_seen_at,approved)
values(p_authority,p_url,p_title,left(p_excerpt,2000),p_hash,now(),now(),false)
on conflict(source_url) do update set
last_seen_at=now(),
title=case when edunav_knowledge.content_hash is distinct from excluded.content_hash then excluded.title else edunav_knowledge.title end,
excerpt=case when edunav_knowledge.content_hash is distinct from excluded.content_hash then excluded.excerpt else edunav_knowledge.excerpt end,
retrieved_at=case when edunav_knowledge.content_hash is distinct from excluded.content_hash then now() else edunav_knowledge.retrieved_at end,
approved=case when edunav_knowledge.content_hash is distinct from excluded.content_hash then false else edunav_knowledge.approved end,
content_hash=excluded.content_hash
$$;
revoke all on function public.edunav_stage_document(text,text,text,text,text) from public,anon,authenticated;
grant execute on function public.edunav_stage_document(text,text,text,text,text) to service_role;
