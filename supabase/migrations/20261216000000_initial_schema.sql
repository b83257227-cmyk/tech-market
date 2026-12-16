create extension if not exists pgcrypto;

create or replace function public.set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at=now(); return new; end; $$;

create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null default '', phone text,
 role text not null default 'customer' check(role in ('customer','partner','seller','admin')),
 account_status text not null default 'active' check(account_status in ('active','pending','suspended')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin insert into public.profiles(id,display_name,phone) values(new.id,coalesce(new.raw_user_meta_data->>'display_name',''),new.phone) on conflict(id) do nothing; return new; end; $$;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
create function public.protect_profile_role() returns trigger language plpgsql as $$
begin if current_user<>'service_role' and (new.role<>old.role or new.account_status<>old.account_status) then raise exception 'Role and account status can only be changed by an administrator'; end if; return new; end; $$;
create trigger protect_profile_role before update on public.profiles for each row execute procedure public.protect_profile_role();

create table public.categories(id uuid primary key default gen_random_uuid(),name_ar text not null,slug text not null unique,description text,sort_order integer not null default 0,is_active boolean not null default true,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create table public.products(
 id uuid primary key default gen_random_uuid(),seller_id uuid references public.profiles(id) on delete set null,category_id uuid references public.categories(id) on delete set null,
 name_ar text not null,description text,brand text,model text,condition text not null default 'new' check(condition in ('new','used','refurbished')),
 price_egp numeric(12,2) check(price_egp is null or price_egp>=0),stock_quantity integer not null default 0 check(stock_quantity>=0),sku text unique,image_urls text[] not null default '{}',
 is_active boolean not null default false,is_demo boolean not null default false,warranty_text text,created_at timestamptz not null default now(),updated_at timestamptz not null default now()
);
create table public.shipping_centers(id uuid primary key default gen_random_uuid(),name text not null,address text not null,phone text,maps_url text,is_active boolean not null default true,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create table public.orders(
 id uuid primary key default gen_random_uuid(),user_id uuid not null references public.profiles(id) on delete restrict,order_number bigint generated always as identity unique,
 customer_name text not null,phone text not null,address text not null,shipping_center_id uuid references public.shipping_centers(id) on delete set null,
 payment_method text not null check(payment_method in ('cash_on_delivery','vodafone_cash','instapay')),
 payment_status text not null default 'pending' check(payment_status in ('pending','awaiting_confirmation','paid','failed','refunded')),
 status text not null default 'pending' check(status in ('pending','confirmed','preparing','shipped','delivered','cancelled','returned')),
 subtotal_egp numeric(12,2) not null default 0 check(subtotal_egp>=0),shipping_egp numeric(12,2) check(shipping_egp is null or shipping_egp>=0),notes text,
 created_at timestamptz not null default now(),updated_at timestamptz not null default now()
);
create table public.order_items(id uuid primary key default gen_random_uuid(),order_id uuid not null references public.orders(id) on delete cascade,product_id uuid references public.products(id) on delete set null,product_name text not null,quantity integer not null check(quantity>0),unit_price_egp numeric(12,2) not null check(unit_price_egp>=0),created_at timestamptz not null default now());
create table public.partner_conversations(id uuid primary key default gen_random_uuid(),participant_a uuid not null references public.profiles(id) on delete cascade,participant_b uuid references public.profiles(id) on delete cascade,is_group boolean not null default false,created_at timestamptz not null default now(),check(participant_b is null or participant_b<>participant_a),check((is_group and participant_b is null) or (not is_group and participant_b is not null)));
create table public.partner_messages(id uuid primary key default gen_random_uuid(),conversation_id uuid not null references public.partner_conversations(id) on delete cascade,sender_id uuid not null references public.profiles(id) on delete cascade,body text not null check(char_length(body) between 1 and 4000),created_at timestamptz not null default now());
create table public.product_reviews(id uuid primary key default gen_random_uuid(),product_id uuid not null references public.products(id) on delete cascade,user_id uuid not null references public.profiles(id) on delete cascade,rating integer not null check(rating between 1 and 5),review_text text check(review_text is null or char_length(review_text)<=2000),is_verified_purchase boolean not null default false,is_published boolean not null default false,created_at timestamptz not null default now(),unique(product_id,user_id));
create table public.support_tickets(id uuid primary key default gen_random_uuid(),user_id uuid not null references public.profiles(id) on delete cascade,subject text not null,message text not null check(char_length(message) between 1 and 5000),status text not null default 'open' check(status in ('open','in_progress','resolved','closed')),created_at timestamptz not null default now(),updated_at timestamptz not null default now());

create index products_public_listing_idx on public.products(is_active,is_demo,category_id,created_at desc);
create index products_seller_idx on public.products(seller_id);
create index orders_user_idx on public.orders(user_id,created_at desc);
create index order_items_order_idx on public.order_items(order_id);
create index partner_messages_conversation_idx on public.partner_messages(conversation_id,created_at);
create index reviews_product_idx on public.product_reviews(product_id,is_published);
create index tickets_user_idx on public.support_tickets(user_id,created_at desc);

do $$ declare t text; begin foreach t in array array['profiles','categories','products','shipping_centers','orders','support_tickets'] loop execute format('create trigger %I before update on public.%I for each row execute procedure public.set_updated_at()','set_updated_at_'||t,t); end loop; end $$;

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.shipping_centers enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.partner_conversations enable row level security;
alter table public.partner_messages enable row level security;
alter table public.product_reviews enable row level security;
alter table public.support_tickets enable row level security;

create policy profiles_select_own on public.profiles for select to authenticated using(id=auth.uid());
create policy profiles_update_own on public.profiles for update to authenticated using(id=auth.uid()) with check(id=auth.uid());
create policy categories_public_read on public.categories for select to anon,authenticated using(is_active=true);
create policy products_public_read on public.products for select to anon,authenticated using(is_active=true and is_demo=false);
create policy products_seller_read_own on public.products for select to authenticated using(seller_id=auth.uid());
create policy products_seller_insert on public.products for insert to authenticated with check(seller_id=auth.uid() and is_active=false and is_demo=false and exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('partner','seller') and p.account_status='active'));
create policy products_seller_update on public.products for update to authenticated using(seller_id=auth.uid() and exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('partner','seller') and p.account_status='active')) with check(seller_id=auth.uid() and exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('partner','seller') and p.account_status='active'));
create policy shipping_centers_public_read on public.shipping_centers for select to anon,authenticated using(is_active=true);
create policy orders_read_own on public.orders for select to authenticated using(user_id=auth.uid());
create policy order_items_read_own on public.order_items for select to authenticated using(exists(select 1 from public.orders o where o.id=order_id and o.user_id=auth.uid()));
create policy conversations_participant_read on public.partner_conversations for select to authenticated using(participant_a=auth.uid() or participant_b=auth.uid());
create policy messages_participant_read on public.partner_messages for select to authenticated using(exists(select 1 from public.partner_conversations c where c.id=conversation_id and (c.participant_a=auth.uid() or c.participant_b=auth.uid())));
create policy messages_sender_insert on public.partner_messages for insert to authenticated with check(sender_id=auth.uid() and exists(select 1 from public.partner_conversations c where c.id=conversation_id and (c.participant_a=auth.uid() or c.participant_b=auth.uid())));
create policy reviews_public_read on public.product_reviews for select to anon,authenticated using(is_published=true);
create policy reviews_insert_own on public.product_reviews for insert to authenticated with check(user_id=auth.uid());
create policy reviews_update_own on public.product_reviews for update to authenticated using(user_id=auth.uid() and is_published=false) with check(user_id=auth.uid() and is_published=false);
create policy tickets_read_own on public.support_tickets for select to authenticated using(user_id=auth.uid());
create policy tickets_insert_own on public.support_tickets for insert to authenticated with check(user_id=auth.uid());

grant usage on schema public to anon,authenticated;
grant select on public.categories,public.products,public.shipping_centers,public.product_reviews to anon,authenticated;
grant select on public.profiles,public.orders,public.order_items,public.partner_conversations to authenticated;
grant update(display_name,phone) on public.profiles to authenticated;
grant insert,update,select on public.products to authenticated;
grant select,insert on public.partner_messages to authenticated;
grant insert,select,update on public.product_reviews to authenticated;
grant select,insert on public.support_tickets to authenticated;

create or replace function public.protect_product_publication() returns trigger language plpgsql as $$
begin if current_user<>'service_role' then if tg_op='INSERT' then if new.seller_id<>auth.uid() or new.is_active<>false or new.is_demo<>false then raise exception 'Partner products must be submitted as drafts'; end if; else if new.seller_id is distinct from old.seller_id or new.is_active is distinct from old.is_active or new.is_demo is distinct from old.is_demo then raise exception 'Only an administrator can publish products'; end if; end if; end if; return new; end; $$;
create trigger protect_product_publication before insert or update on public.products for each row execute procedure public.protect_product_publication();
create or replace function public.protect_review_verification() returns trigger language plpgsql as $$
begin if current_user<>'service_role' then if tg_op='INSERT' then if new.user_id<>auth.uid() then raise exception 'Review owner mismatch'; end if; new.is_verified_purchase:=false; new.is_published:=false; else if new.user_id is distinct from old.user_id or new.is_verified_purchase is distinct from old.is_verified_purchase or new.is_published is distinct from old.is_published then raise exception 'Only an administrator can verify or publish reviews'; end if; end if; end if; return new; end; $$;
create trigger protect_review_verification before insert or update on public.product_reviews for each row execute procedure public.protect_review_verification();

create or replace function public.create_store_order(p_items jsonb,p_customer_name text,p_phone text,p_address text,p_payment_method text,p_shipping_center_id uuid default null,p_notes text default null)
returns table(order_id uuid,order_number bigint,subtotal_egp numeric) language plpgsql security definer set search_path=public as $$
declare v_user uuid:=auth.uid();v_order_id uuid;v_order_number bigint;v_total numeric(12,2):=0;v_line record;v_product public.products%rowtype;
begin
 if v_user is null then raise exception 'Authentication required';end if;
 if length(trim(coalesce(p_customer_name,'')))<2 or length(trim(coalesce(p_phone,'')))<8 or length(trim(coalesce(p_address,'')))<8 then raise exception 'Customer details are incomplete';end if;
 if p_payment_method not in ('cash_on_delivery','vodafone_cash','instapay') then raise exception 'Unsupported payment method';end if;
 if jsonb_typeof(p_items)<>'array' or jsonb_array_length(p_items)<1 or jsonb_array_length(p_items)>30 then raise exception 'Invalid order items';end if;
 if p_shipping_center_id is not null and not exists(select 1 from public.shipping_centers s where s.id=p_shipping_center_id and s.is_active) then raise exception 'Shipping center unavailable';end if;
 for v_line in select (x.product_id)::uuid product_id,sum(x.quantity)::integer quantity from jsonb_to_recordset(p_items) as x(product_id text,quantity integer) group by x.product_id order by (x.product_id)::uuid loop
  if v_line.quantity<1 or v_line.quantity>10 then raise exception 'Quantity limit exceeded';end if;
  select * into v_product from public.products where id=v_line.product_id for update;
  if not found or not v_product.is_active or v_product.is_demo or v_product.price_egp is null or v_product.stock_quantity<v_line.quantity then raise exception 'Product unavailable or stock insufficient';end if;
  v_total:=v_total+(v_product.price_egp*v_line.quantity);
 end loop;
 insert into public.orders(user_id,customer_name,phone,address,shipping_center_id,payment_method,subtotal_egp,notes)
 values(v_user,trim(p_customer_name),trim(p_phone),trim(p_address),p_shipping_center_id,p_payment_method,v_total,nullif(trim(coalesce(p_notes,'')),''))
 returning id,orders.order_number into v_order_id,v_order_number;
 for v_line in select (x.product_id)::uuid product_id,sum(x.quantity)::integer quantity from jsonb_to_recordset(p_items) as x(product_id text,quantity integer) group by x.product_id order by (x.product_id)::uuid loop
  select * into v_product from public.products where id=v_line.product_id for update;
  update public.products set stock_quantity=stock_quantity-v_line.quantity,updated_at=now() where id=v_product.id;
  insert into public.order_items(order_id,product_id,product_name,quantity,unit_price_egp) values(v_order_id,v_product.id,v_product.name_ar,v_line.quantity,v_product.price_egp);
 end loop;
 return query select v_order_id,v_order_number,v_total;
end; $$;
revoke all on function public.create_store_order(jsonb,text,text,text,text,uuid,text) from public;
grant execute on function public.create_store_order(jsonb,text,text,text,text,uuid,text) to authenticated;

insert into public.categories(name_ar,slug,sort_order) values
('سماعات AirPods جديدة','airpods-new',1),('سماعات AirPods مستعملة','airpods-used',2),('الكابلات والشواحن','cables-chargers',3),('جرابات iPhone','cases-iphone',4),('جرابات Samsung','cases-samsung',5),('جرابات Xiaomi وRedmi','cases-xiaomi',6),('جرابات OPPO وvivo وRealme','cases-other',7),('باور بانك','power-banks',8),('إكسسوارات أخرى','other-accessories',9) on conflict(slug) do nothing;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('product-images','product-images',true,5242880,array['image/jpeg','image/png','image/webp']) on conflict(id) do nothing;
create policy product_images_public_read on storage.objects for select to anon,authenticated using(bucket_id='product-images');
create policy product_images_partner_upload on storage.objects for insert to authenticated with check(bucket_id='product-images' and owner_id=auth.uid()::text and exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('partner','seller') and p.account_status='active'));
create policy product_images_owner_update on storage.objects for update to authenticated using(bucket_id='product-images' and owner_id=auth.uid()::text) with check(bucket_id='product-images' and owner_id=auth.uid()::text);
create policy product_images_owner_delete on storage.objects for delete to authenticated using(bucket_id='product-images' and owner_id=auth.uid()::text);
