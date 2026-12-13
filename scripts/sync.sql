-- Scoop : synchronisation de la progression. À exécuter UNE FOIS dans Supabase (SQL Editor, puis Run).
-- Le serveur ne reçoit que des données chiffrées ; personne ne peut lister ni lire la table directement.
create table if not exists public.scoop_sync (
  id         text primary key,            -- empreinte du code de synchronisation
  data       text not null,               -- progression chiffrée
  rev        bigint not null default 1,
  updated_at timestamptz not null default now()
);
alter table public.scoop_sync enable row level security;   -- aucune règle : aucun accès direct
revoke all on public.scoop_sync from anon, authenticated;

create or replace function public.scoop_get(p_id text)
returns table (data text, rev bigint)
language sql security definer set search_path = public as $$
  select s.data, s.rev from public.scoop_sync s where s.id = p_id;
$$;

-- écrit seulement si la version n'a pas changé depuis la lecture ; renvoie la nouvelle version, ou -1
create or replace function public.scoop_put(p_id text, p_data text, p_rev bigint)
returns bigint
language plpgsql security definer set search_path = public as $$
declare v bigint;
begin
  if length(p_id) <> 64 or length(p_data) > 3000000 then raise exception 'taille refusée'; end if;
  if p_rev = 0 then
    if (select count(*) from public.scoop_sync) >= 500 then raise exception 'limite atteinte'; end if;
    insert into public.scoop_sync (id, data) values (p_id, p_data) on conflict (id) do nothing returning rev into v;
  else
    update public.scoop_sync s set data = p_data, rev = s.rev + 1, updated_at = now()
     where s.id = p_id and s.rev = p_rev returning s.rev into v;
  end if;
  return coalesce(v, -1);
end $$;

revoke all on function public.scoop_get(text), public.scoop_put(text, text, bigint) from public;
grant execute on function public.scoop_get(text), public.scoop_put(text, text, bigint) to anon;

-- Comptes : le pseudo doit être unique. Aucun mot de passe ne parvient au serveur.
create table if not exists public.scoop_account (
  pseudo     text primary key,
  created_at timestamptz not null default now()
);
alter table public.scoop_account enable row level security;
revoke all on public.scoop_account from anon, authenticated;

create or replace function public.scoop_register(p_pseudo text, p_id text, p_data text)
returns text
language plpgsql security definer set search_path = public as $$
begin
  if p_pseudo !~ '^[a-z0-9._-]{3,24}$' or length(p_id) <> 64 or length(p_data) > 3000000 then raise exception 'demande refusée'; end if;
  if (select count(*) from public.scoop_account) >= 500 then raise exception 'limite atteinte'; end if;
  insert into public.scoop_account (pseudo) values (p_pseudo) on conflict do nothing;
  if not found then return 'pris'; end if;
  insert into public.scoop_sync (id, data) values (p_id, p_data);
  return 'ok';
end $$;

revoke all on function public.scoop_register(text, text, text) from public;
grant execute on function public.scoop_register(text, text, text) to anon;
