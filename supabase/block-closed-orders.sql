-- Refuses new orders while a shop is closed. Run once in the Supabase SQL Editor.
-- Uses the opens/closes/is_active columns of `shops`, on Nigeria time.
create or replace function public.block_closed_shop_orders()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  s public.shops%rowtype;
  cur time := (now() at time zone 'Africa/Lagos')::time;
begin
  select * into s from public.shops where id = new.shop_id;
  if not found then
    return new; -- an unknown shop is rejected by the existing checks
  end if;
  if not s.is_active
     or not case
          when s.opens = s.closes then true
          when s.opens < s.closes then cur >= s.opens and cur < s.closes
          else cur >= s.opens or cur < s.closes -- closes after midnight
        end
  then
    raise exception '% is closed. Please order during opening hours.', s.name;
  end if;
  return new;
end;
$$;

drop trigger if exists block_closed_shop_orders on public.orders;
create trigger block_closed_shop_orders
  before insert on public.orders
  for each row execute function public.block_closed_shop_orders();
