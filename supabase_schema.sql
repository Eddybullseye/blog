-- Posts
create table posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text,
  cover_image_url text,
  author_id uuid references auth.users(id),
  category_id uuid, -- Reference to categories id, omitting foreign key here for simplicity if tables created out of order
  status text check (status in ('draft','in_review','published','archived')) default 'draft',
  published_at timestamptz,
  scheduled_at timestamptz,
  meta_title text,
  meta_description text,
  reading_time int,
  view_count int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Profiles (Linked to auth.users)
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  role text check (role in ('admin', 'editor_in_chief', 'editor')) not null default 'editor',
  bio text,
  slug text unique,
  created_at timestamptz default now()
);

-- Categories
create table categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  cover_image_url text,
  parent_id uuid references categories(id),
  sort_order int default 0
);

-- Tags
create table tags (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null
);

-- Post ↔ Tag (many-to-many)
create table post_tags (
  post_id uuid references posts(id) on delete cascade,
  tag_id uuid references tags(id) on delete cascade,
  primary key (post_id, tag_id)
);

-- Review comments
create table post_reviews (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references posts(id) on delete cascade,
  reviewer_id uuid references profiles(id),
  comment text,
  action text check (action in ('approved','changes_requested','rejected')),
  created_at timestamptz default now()
);

-- Page views
create table page_views (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references posts(id) on delete cascade,
  viewed_at timestamptz default now(),
  referrer text,
  country text
);

-- RLS Policies
alter table profiles enable row level security;
create policy "Users can read own profile" on profiles for select using (auth.uid() = id);
create policy "Admins can read all profiles" on profiles for select using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);

alter table posts enable row level security;
create policy "Public can read published posts" on posts for select using (status = 'published');
create policy "Authors can manage own posts" on posts for all using (auth.uid() = author_id);
create policy "EIC and Admin can manage all posts" on posts for all using (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin', 'editor_in_chief'))
);
