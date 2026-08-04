create table if not exists public.menu_items (
  id text primary key,
  name text not null,
  category text not null,
  description text not null,
  price numeric(10, 2) not null,
  image text not null,
  stock_quantity integer not null default 0,
  is_available boolean not null default true,
  rating numeric(3, 2) not null default 0,
  reviews_count integer not null default 0,
  calories integer not null default 0,
  ingredients text[] not null default '{}',
  diet_type text not null,
  is_popular boolean not null default false,
  is_special boolean not null default false
);

create table if not exists public.orders (
  id text primary key,
  user_id text,
  customer_name text not null,
  customer_phone text not null,
  customer_email text not null,
  address text,
  items jsonb not null default '[]'::jsonb,
  subtotal numeric(10, 2) not null,
  tax numeric(10, 2) not null,
  total_price numeric(10, 2) not null,
  payment_method text not null,
  payment_status text not null,
  order_status text not null,
  created_at timestamptz not null default now(),
  notes text
);

create table if not exists public.reservations (
  id text primary key,
  user_id text,
  customer_name text not null,
  customer_phone text not null,
  customer_email text not null,
  date date not null,
  time text not null,
  guests integer not null,
  seating_preference text not null,
  special_requests text,
  status text not null,
  created_at timestamptz not null default now()
);
