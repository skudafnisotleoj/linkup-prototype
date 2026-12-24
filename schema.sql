create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null default '' check (char_length(name) <= 40),
  role text not null default 'Other' check (char_length(role) <= 30),
  bio  text not null default '' check (char_length(bio) <= 500)
);

-- Row level security: signed-in users can read profiles, but only edit their own.
alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (name, role, bio) on public.profiles to authenticated;
create policy "read profiles" on public.profiles for select to authenticated using (true);
create policy "edit own profile" on public.profiles for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- Make a profile automatically when someone signs up.
create function public.new_profile() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, name)
  values (new.id, left(coalesce(new.raw_user_meta_data->>'name', ''), 40));
  return new;
end $$;
create trigger on_signup after insert on auth.users
  for each row execute function public.new_profile();
