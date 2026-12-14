alter table public.edunav_knowledge add column content_hash text;
alter table public.edunav_knowledge add column last_seen_at timestamptz;
create function public.edunav_stage_link(p_authority text,p_url text,p_title text,p_hash text)
returns void language sql security invoker set search_path = '' as $$
insert into public.edunav_knowledge(authority,source_url,title,excerpt,content_hash,retrieved_at,last_seen_at,approved)
values(p_authority,p_url,p_title,'Official portal link label only; open the source for details.',p_hash,now(),now(),false)
on conflict(source_url) do update set
last_seen_at=now(),
title=excluded.title,
content_hash=excluded.content_hash,
retrieved_at=case when edunav_knowledge.content_hash is distinct from excluded.content_hash then now() else edunav_knowledge.retrieved_at end,
approved=case when edunav_knowledge.content_hash is distinct from excluded.content_hash then false else edunav_knowledge.approved end
$$;
revoke all on function public.edunav_stage_link(text,text,text,text) from public,anon,authenticated;
grant execute on function public.edunav_stage_link(text,text,text,text) to service_role;
