-- Salvataggi di Piccoli Passi (gia' applicato sul server): ognuno legge e scrive soltanto il proprio.
create table if not exists public.salvataggi_passi (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  dati jsonb not null check (pg_column_size(dati) < 200000),
  foto jsonb not null default '[]'::jsonb check (pg_column_size(foto) < 1500000),
  aggiornato timestamptz not null default now()
);
alter table public.salvataggi_passi enable row level security;
revoke all on public.salvataggi_passi from anon, authenticated;
grant select, insert, update, delete on public.salvataggi_passi to authenticated;
create policy "legge il suo" on public.salvataggi_passi for select to authenticated using ((select auth.uid()) = user_id);
create policy "crea il suo" on public.salvataggi_passi for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "aggiorna il suo" on public.salvataggi_passi for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "cancella il suo" on public.salvataggi_passi for delete to authenticated using ((select auth.uid()) = user_id);
