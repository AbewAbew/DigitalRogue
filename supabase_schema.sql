-- Create a table for blog posts
create table public.posts (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  content text not null,
  excerpt text,
  slug text unique not null,
  image_url text,
  author text default 'Anonymous',
  published_at timestamp with time zone
);

-- Set up Row Level Security (RLS)
alter table public.posts enable row level security;

-- Allow public read access
create policy "Public posts are viewable by everyone"
  on public.posts for select
  using (true);

-- Allow authenticated users to insert (using basic auth or anon for now if simplified, but best to restrict)
-- For this demo/task, allowing anon insert for the admin page to work easily without full auth setup first, 
-- BUT explicit user instruction implies they will use it. 
-- We'll allow anon insert for now to unblock the "posting page" functionality if no auth is present.
create policy "Anyone can insert posts"
  on public.posts for insert
  with check (true);

-- Create a storage bucket for blog images
insert into storage.buckets (id, name, public) 
values ('blog-images', 'blog-images', true);

-- Storage policies
create policy "Public Access to Blog Images"
  on storage.objects for select
  using ( bucket_id = 'blog-images' );

create policy "Anyone can upload Blog Images"
  on storage.objects for insert
  with check ( bucket_id = 'blog-images' );
