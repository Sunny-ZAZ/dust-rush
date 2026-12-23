-- Da incollare una volta sola in Supabase > SQL Editor > Run.
-- Ogni giocatore può leggere e scrivere soltanto il proprio salvataggio.
create table if not exists public.salvataggi (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  dati jsonb not null check (pg_column_size(dati) < 200000),
  aggiornato timestamptz not null default now()
);
alter table public.salvataggi enable row level security;
revoke all on public.salvataggi from anon;
grant select, insert, update, delete on public.salvataggi to authenticated;
create policy "legge il suo"    on public.salvataggi for select to authenticated using ((select auth.uid()) = user_id);
create policy "crea il suo"     on public.salvataggi for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "aggiorna il suo" on public.salvataggi for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "cancella il suo" on public.salvataggi for delete to authenticated using ((select auth.uid()) = user_id);
