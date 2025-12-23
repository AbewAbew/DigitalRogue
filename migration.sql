-- Run these commands in your Supabase SQL Editor to update your table

ALTER TABLE public.posts 
ADD COLUMN IF NOT EXISTS author text DEFAULT 'Admin';

ALTER TABLE public.posts 
ADD COLUMN IF NOT EXISTS published_at timestamp with time zone;
