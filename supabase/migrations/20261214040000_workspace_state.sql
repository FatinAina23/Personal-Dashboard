create table if not exists public.workspace_state (workspace_id text primary key, data jsonb not null default '{}'::jsonb, updated_at timestamptz not null default now());
alter table public.workspace_state enable row level security;
drop policy if exists "Shared workspace state access" on public.workspace_state;
create policy "Shared workspace state access" on public.workspace_state for all to anon, authenticated using (workspace_id = 'get-that-done-shared') with check (workspace_id = 'get-that-done-shared');
grant select, insert, update on public.workspace_state to anon;
