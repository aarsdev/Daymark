-- Daymark workspace schema.
-- Run in the Supabase SQL editor.

create table if not exists public.workspaces (
  user_id uuid primary key
    references auth.users(id)
    on delete cascade,

  payload jsonb not null
    default '{}'::jsonb,

  revision bigint not null
    default 0
    check (revision >= 0),

  updated_at timestamptz not null
    default now(),

  constraint workspace_payload_is_object
    check (jsonb_typeof(payload) = 'object'),

  constraint workspace_payload_size
    check (
      octet_length(payload::text) <= 2000000
    )
);

alter table public.workspaces
enable row level security;

revoke all
on public.workspaces
from anon;

revoke all
on public.workspaces
from authenticated;

grant select, insert, update
on public.workspaces
to authenticated;

drop policy if exists "Read own workspace"
on public.workspaces;

create policy "Read own workspace"
on public.workspaces
for select
to authenticated
using (
  (select auth.uid()) = user_id
);

drop policy if exists "Create own workspace"
on public.workspaces;

create policy "Create own workspace"
on public.workspaces
for insert
to authenticated
with check (
  (select auth.uid()) = user_id
);

drop policy if exists "Update own workspace"
on public.workspaces;

create policy "Update own workspace"
on public.workspaces
for update
to authenticated
using (
  (select auth.uid()) = user_id
)
with check (
  (select auth.uid()) = user_id
);
