-- MobileBazaar PK - Supabase migration 0001
-- Run in Supabase Dashboard > SQL Editor. Requires the pgcrypto extension for gen_random_uuid().
-- Tables: profiles, brands, models, cities, listings, listing_images, conversations,
-- messages, favorites, orders, order_items, payments, reports, notifications,
-- packages, subscriptions, dealer_profiles, blog_posts, login_events, admin_settings.
-- Payments at launch: seller's OWN JazzCash / Easypaisa number on the listing/profile.
-- Buyer pays the seller directly. NO platform payment gateway is connected here.

create extension if not exists pgcrypto;

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text,
  mobile_number text,
  city text,
  account_type text default 'buyer' check (account_type in ('buyer','seller','dealer','admin')),
  role text default 'buyer' check (role in ('buyer','seller','dealer','admin')),
  payment_jazzcash text,
  payment_easypaisa text,
  payment_other text,
  avatar_url text,
  verified boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists brands (id uuid primary key default gen_random_uuid(), name text unique not null, slug text unique not null, created_at timestamptz default now());
create table if not exists models (id uuid primary key default gen_random_uuid(), brand_id uuid references brands(id) on delete cascade, name text not null, created_at timestamptz default now(), unique(brand_id, name));
create table if not exists cities (id uuid primary key default gen_random_uuid(), name text unique not null, province text, created_at timestamptz default now());
create table if not exists admin_settings (id int primary key default 1, free_ads boolean default true, moderation_required boolean default true, max_images int default 8, max_image_mb int default 5, updated_at timestamptz default now());

create table if not exists listings (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid references profiles(id) on delete cascade,
  title text not null,
  brand text not null,
  model text not null,
  variant text,
  ram_gb int,
  storage_gb int,
  color text,
  condition text check (condition in ('Brand New','Like New','Excellent','Good','Fair','Needs Repair')),
  pta_status text check (pta_status in ('PTA Approved','Non-PTA','CPID','Unknown')),
  sim_status text,
  network_status text,
  purchase_year int,
  purchase_date date,
  phone_age_months int,
  charger_included boolean default false,
  box_included boolean default false,
  warranty_card_number text,
  warranty_expiry date,
  imei_last4 char(4),
  battery_health int check (battery_health is null or (battery_health between 0 and 100)),
  display_original boolean,
  battery_original boolean,
  ever_repaired boolean,
  description text,
  price_pkr int not null check (price_pkr >= 0),
  negotiable boolean default true,
  min_acceptable_price int,
  city text not null,
  area text,
  seller_name text,
  mobile_number text,
  whatsapp_number text,
  payment_jazzcash text,
  payment_easypaisa text,
  payment_other text,
  local_pickup boolean default true,
  home_delivery boolean default false,
  courier_delivery boolean default false,
  cod_available boolean default false,
  online_payment_available boolean default false,
  delivery_charges int default 0,
  status text default 'pending' check (status in ('draft','pending','published','rejected','expired','sold','suspended')),
  featured boolean default false,
  views int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists idx_listings_status on listings(status);
create index if not exists idx_listings_brand on listings(brand);
create index if not exists idx_listings_city on listings(city);
create index if not exists idx_listings_price on listings(price_pkr);
create index if not exists idx_listings_pta on listings(pta_status);

create table if not exists listing_images (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid references listings(id) on delete cascade,
  storage_path text not null,
  label text check (label in ('Front','Back','Left Side','Right Side','Display On','Camera','Accessories','Box','IMEI / Serial Screenshot')),
  is_primary boolean default false,
  sort_order int default 0,
  created_at timestamptz default now()
);

create table if not exists conversations (id uuid primary key default gen_random_uuid(), listing_id uuid references listings(id) on delete set null, buyer_id uuid references profiles(id) on delete cascade, seller_id uuid references profiles(id) on delete cascade, created_at timestamptz default now(), unique(listing_id, buyer_id, seller_id));
create table if not exists messages (id uuid primary key default gen_random_uuid(), conversation_id uuid references conversations(id) on delete cascade, sender_id uuid references profiles(id) on delete cascade, body text not null, read_at timestamptz, created_at timestamptz default now());
create index if not exists idx_messages_conversation on messages(conversation_id);
create table if not exists favorites (id uuid primary key default gen_random_uuid(), user_id uuid references profiles(id) on delete cascade, listing_id uuid references listings(id) on delete cascade, created_at timestamptz default now(), unique(user_id, listing_id));
create table if not exists orders (id uuid primary key default gen_random_uuid(), listing_id uuid references listings(id) on delete set null, buyer_id uuid references profiles(id) on delete cascade, seller_id uuid references profiles(id) on delete cascade, price_pkr int not null, delivery_charges int default 0, total_pkr int not null, payment_method text check (payment_method in ('COD','JazzCash','Easypaisa','Online','Other')), delivery_method text, buyer_name text, buyer_phone text, delivery_address text, city text, area text, status text default 'pending' check (status in ('pending','awaiting_payment','paid','awaiting_seller_confirmation','confirmed','processing','shipped','out_for_delivery','delivered','completed','cancelled','returned','refunded','disputed')), created_at timestamptz default now(), updated_at timestamptz default now());
create table if not exists order_items (id uuid primary key default gen_random_uuid(), order_id uuid references orders(id) on delete cascade, listing_id uuid references listings(id) on delete set null, title_snapshot text, price_snapshot int not null);
create table if not exists payments (id uuid primary key default gen_random_uuid(), order_id uuid references orders(id) on delete cascade, method text, transaction_id text, amount_pkr int, status text default 'pending', created_at timestamptz default now());
create table if not exists reports (id uuid primary key default gen_random_uuid(), reporter_id uuid references profiles(id) on delete set null, listing_id uuid references listings(id) on delete cascade, reason text not null, status text default 'open', created_at timestamptz default now());
create table if not exists notifications (id uuid primary key default gen_random_uuid(), user_id uuid references profiles(id) on delete cascade, type text, title text, body text, read boolean default false, created_at timestamptz default now());
create table if not exists packages (id uuid primary key default gen_random_uuid(), name text unique not null, price_pkr int default 0, duration_days int default 30, benefits text, created_at timestamptz default now());
create table if not exists subscriptions (id uuid primary key default gen_random_uuid(), user_id uuid references profiles(id) on delete cascade, package_id uuid references packages(id), starts_at timestamptz, ends_at timestamptz, active boolean default true);
create table if not exists dealer_profiles (id uuid primary key default gen_random_uuid(), user_id uuid references profiles(id) on delete cascade unique, shop_name text, shop_logo_url text, verified boolean default false, created_at timestamptz default now());
create table if not exists blog_posts (id uuid primary key default gen_random_uuid(), title text not null, slug text unique not null, body text, seo_title text, seo_description text, published boolean default false, created_at timestamptz default now());
create table if not exists login_events (id uuid primary key default gen_random_uuid(), user_id uuid references profiles(id) on delete set null, email text, created_at timestamptz default now());
create index if not exists idx_login_events_created on login_events(created_at);

insert into brands (name, slug) values
('Apple','apple'),('Samsung','samsung'),('Google Pixel','google-pixel'),('Xiaomi','xiaomi'),('Redmi','redmi'),('Oppo','oppo'),('Vivo','vivo'),('Realme','realme'),('Infinix','infinix'),('Tecno','tecno'),('OnePlus','oneplus'),('Motorola','motorola'),('Nokia','nokia'),('Huawei','huawei'),('Other','other')
on conflict (name) do nothing;

insert into cities (name, province) values
('Lahore','Punjab'),('Karachi','Sindh'),('Islamabad','Islamabad Capital Territory'),('Rawalpindi','Punjab'),('Multan','Punjab'),('Faisalabad','Punjab'),('Peshawar','Khyber Pakhtunkhwa'),('Quetta','Balochistan'),('Hyderabad','Sindh'),('Gujranwala','Punjab'),('Sialkot','Punjab'),('Bahawalpur','Punjab'),('Sargodha','Punjab')
on conflict (name) do nothing;

insert into packages (name, price_pkr, duration_days, benefits) values
('Free Listing',0,30,'Standard listing, free'),('Featured Listing',999,7,'Top of search results for 7 days'),('Premium Listing',1999,30,'Featured + homepage for 30 days'),('Dealer Monthly',4999,30,'Dealer badge, multiple listings'),('Dealer Yearly',49999,365,'Dealer badge, multiple listings, yearly')
on conflict (name) do nothing;

insert into admin_settings (id) values (1) on conflict (id) do nothing;

-- Row Level Security
alter table profiles enable row level security;
alter table listings enable row level security;
alter table listing_images enable row level security;
alter table conversations enable row level security;
alter table messages enable row level security;
alter table favorites enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table payments enable row level security;
alter table reports enable row level security;
alter table notifications enable row level security;
alter table packages enable row level security;
alter table subscriptions enable row level security;
alter table dealer_profiles enable row level security;
alter table blog_posts enable row level security;
alter table login_events enable row level security;
alter table brands enable row level security;
alter table models enable row level security;
alter table cities enable row level security;
alter table admin_settings enable row level security;

create policy "public read profiles" on profiles for select using (true);
create policy "own profile update" on profiles for update using (auth.uid() = id);
create policy "own profile insert" on profiles for insert with check (auth.uid() = id);
create policy "public read brands" on brands for select using (true);
create policy "public read cities" on cities for select using (true);
create policy "public read packages" on packages for select using (true);
create policy "public read published listings" on listings for select using (status = 'published' or seller_id = auth.uid());
create policy "authenticated insert listing" on listings for insert with check (auth.role() = 'authenticated');
create policy "seller update own listing" on listings for update using (seller_id = auth.uid());
create policy "seller delete own listing" on listings for delete using (seller_id = auth.uid());
create policy "admin delete any listing" on listings for delete using (exists (select 1 from profiles where id = auth.uid() and role = 'admin'));
create policy "admin delete any profile" on profiles for delete using (exists (select 1 from profiles where id = auth.uid() and role = 'admin'));
create policy "public read listing images" on listing_images for select using (true);
create policy "authenticated insert listing image" on listing_images for insert with check (auth.role() = 'authenticated');
create policy "participants read conversations" on conversations for select using (buyer_id = auth.uid() or seller_id = auth.uid());
create policy "authenticated insert conversation" on conversations for insert with check (auth.role() = 'authenticated');
create policy "participants read messages" on messages for select using (exists (select 1 from conversations c where c.id = messages.conversation_id and (c.buyer_id = auth.uid() or c.seller_id = auth.uid())));
create policy "authenticated insert message" on messages for insert with check (auth.role() = 'authenticated' and sender_id = auth.uid());
create policy "own favorites" on favorites for all using (user_id = auth.uid());
create policy "order parties read orders" on orders for select using (buyer_id = auth.uid() or seller_id = auth.uid());
create policy "authenticated insert order" on orders for insert with check (auth.role() = 'authenticated' and buyer_id = auth.uid());
create policy "own notifications" on notifications for select using (user_id = auth.uid());
create policy "authenticated insert report" on reports for insert with check (auth.role() = 'authenticated');
create policy "public read published blog" on blog_posts for select using (published = true);
create policy "admin read login events" on login_events for select using (exists (select 1 from profiles where id = auth.uid() and role = 'admin'));
