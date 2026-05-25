-- PorkUp Database Schema
-- Run this in Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users table (extends Supabase auth.users)
create table if not exists public.users (
  id uuid references auth.users(id) on delete cascade primary key,
  name text not null,
  email text not null unique,
  monthly_income numeric(12,2) default null,
  financial_challenge text default null,
  created_at timestamptz default now()
);

-- Categories table
create table if not exists public.categories (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  icon text not null,
  color text not null,
  is_default boolean default true,
  created_at timestamptz default now()
);

-- Transactions table
create table if not exists public.transactions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  amount numeric(12,2) not null,
  type text check (type in ('income', 'expense')) not null,
  description text not null,
  category text not null,
  date date not null,
  created_at timestamptz default now()
);

-- Goals table
create table if not exists public.goals (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  title text not null,
  target_value numeric(12,2) not null,
  current_value numeric(12,2) default 0,
  deadline date not null,
  status text check (status in ('active', 'completed', 'cancelled')) default 'active',
  created_at timestamptz default now()
);

-- User gamification table
create table if not exists public.user_gamification (
  user_id uuid references public.users(id) on delete cascade primary key,
  xp_total integer default 0,
  level text default 'Iniciante',
  current_streak integer default 0,
  longest_streak integer default 0,
  last_checkin_date date default null
);

-- Challenges table
create table if not exists public.challenges (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text not null,
  xp_reward integer not null,
  duration_days integer not null,
  created_at timestamptz default now()
);

-- User challenges table
create table if not exists public.user_challenges (
  user_id uuid references public.users(id) on delete cascade,
  challenge_id uuid references public.challenges(id) on delete cascade,
  progress integer default 0,
  status text check (status in ('active', 'completed', 'failed')) default 'active',
  joined_at timestamptz default now(),
  primary key (user_id, challenge_id)
);

-- XP events table
create table if not exists public.xp_events (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  event_type text not null,
  xp_amount integer not null,
  created_at timestamptz default now()
);

-- Row Level Security (RLS)
alter table public.users enable row level security;
alter table public.transactions enable row level security;
alter table public.goals enable row level security;
alter table public.user_gamification enable row level security;
alter table public.user_challenges enable row level security;
alter table public.xp_events enable row level security;
alter table public.categories enable row level security;
alter table public.challenges enable row level security;

-- RLS Policies
create policy "Users can view own profile" on public.users
  for select using (auth.uid() = id);

create policy "Users can update own profile" on public.users
  for update using (auth.uid() = id);

create policy "Users can insert own profile" on public.users
  for insert with check (auth.uid() = id);

create policy "Users can view own transactions" on public.transactions
  for select using (auth.uid() = user_id);

create policy "Users can insert own transactions" on public.transactions
  for insert with check (auth.uid() = user_id);

create policy "Users can update own transactions" on public.transactions
  for update using (auth.uid() = user_id);

create policy "Users can delete own transactions" on public.transactions
  for delete using (auth.uid() = user_id);

create policy "Users can view own goals" on public.goals
  for select using (auth.uid() = user_id);

create policy "Users can insert own goals" on public.goals
  for insert with check (auth.uid() = user_id);

create policy "Users can update own goals" on public.goals
  for update using (auth.uid() = user_id);

create policy "Users can delete own goals" on public.goals
  for delete using (auth.uid() = user_id);

create policy "Users can view own gamification" on public.user_gamification
  for select using (auth.uid() = user_id);

create policy "Users can insert own gamification" on public.user_gamification
  for insert with check (auth.uid() = user_id);

create policy "Users can update own gamification" on public.user_gamification
  for update using (auth.uid() = user_id);

create policy "Users can view own challenges" on public.user_challenges
  for select using (auth.uid() = user_id);

create policy "Users can insert own challenges" on public.user_challenges
  for insert with check (auth.uid() = user_id);

create policy "Users can update own challenges" on public.user_challenges
  for update using (auth.uid() = user_id);

create policy "Users can view own xp events" on public.xp_events
  for select using (auth.uid() = user_id);

create policy "Users can insert own xp events" on public.xp_events
  for insert with check (auth.uid() = user_id);

create policy "Everyone can view categories" on public.categories
  for select using (true);

create policy "Everyone can view challenges" on public.challenges
  for select using (true);

-- Default Categories Seed
insert into public.categories (name, icon, color, is_default) values
  ('Alimentação', 'utensils', '#BA7517', true),
  ('Transporte', 'car', '#185FA5', true),
  ('Lazer', 'gamepad-2', '#993556', true),
  ('Saúde', 'heart-pulse', '#3B6D11', true),
  ('Moradia', 'home', '#534AB7', true),
  ('Educação', 'book', '#0F6E56', true),
  ('Receita', 'trending-up', '#3B6D11', true),
  ('Outros', 'circle-dot', '#5F5E5A', true)
on conflict do nothing;

-- Default Challenges Seed
insert into public.challenges (title, description, xp_reward, duration_days) values
  ('5 dias sem delivery', 'Passe 5 dias sem pedir delivery de comida', 150, 5),
  ('Semana econômica', 'Reduza seus gastos em 20% em relação à semana anterior', 150, 7),
  ('Meta de transporte', 'Use transporte público por 5 dias consecutivos', 150, 5),
  ('Sem lazer pago', 'Fique 7 dias sem gastos com entretenimento pago', 150, 7),
  ('Culinária em casa', 'Cozinhe em casa todos os dias por uma semana', 150, 7)
on conflict do nothing;

-- Function to handle user creation
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, name, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)), new.email);

  insert into public.user_gamification (user_id, xp_total, level, current_streak, longest_streak)
  values (new.id, 0, 'Iniciante', 0, 0);

  return new;
end;
$$ language plpgsql security definer;

-- Trigger for new user
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
