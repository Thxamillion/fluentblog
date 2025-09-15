-- Fluent Diary Blog Database Schema
-- Run this in your Supabase SQL editor

-- Enable RLS
ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret';

-- Blog Posts Table
CREATE TABLE blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text,
  content text NOT NULL,
  featured_image text, -- URL to featured image

  -- SEO fields
  seo_title text,
  meta_description text,

  -- Content organization
  category text NOT NULL,
  tags text[],

  -- Language learning specific fields
  difficulty_level text CHECK (difficulty_level IN ('Beginner', 'Intermediate', 'Advanced')),
  language_focus text, -- e.g., 'Spanish', 'French', 'General'

  -- Publishing status
  published boolean DEFAULT false,
  featured boolean DEFAULT false, -- For homepage featured posts
  published_at timestamp with time zone,

  -- AI generation fields (for future use)
  ai_generated boolean DEFAULT false,
  ai_prompt text,
  ai_model text, -- Track which AI model was used

  -- Metadata
  reading_time_minutes integer,
  view_count integer DEFAULT 0,
  likes_count integer DEFAULT 0,

  -- Timestamps
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Blog Images Table
CREATE TABLE blog_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES blog_posts(id) ON DELETE CASCADE,
  file_name text NOT NULL,
  file_path text NOT NULL, -- Supabase Storage path
  storage_key text NOT NULL, -- Storage bucket key
  alt_text text,
  caption text,
  file_size integer, -- Size in bytes
  width integer,
  height integer,
  mime_type text,
  is_featured boolean DEFAULT false, -- Is this the post's featured image
  created_at timestamp with time zone DEFAULT now()
);

-- Categories Table (for better management)
CREATE TABLE blog_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  color text, -- For badge colors
  icon text, -- Icon name
  post_count integer DEFAULT 0, -- Cached count
  created_at timestamp with time zone DEFAULT now()
);

-- Insert default categories
INSERT INTO blog_categories (name, slug, description, color, icon) VALUES
  ('Grammar Tips', 'grammar-tips', 'Master grammar rules and structures', 'bg-primary/20 text-primary-700', 'BookOpen'),
  ('Vocabulary Building', 'vocabulary', 'Expand your word knowledge effectively', 'bg-green-100 text-green-700', 'Brain'),
  ('Cultural Insights', 'cultural-insights', 'Understand the culture behind the language', 'bg-purple-100 text-purple-700', 'Globe'),
  ('Study Methods', 'study-methods', 'Proven techniques for faster learning', 'bg-orange-100 text-orange-700', 'Target'),
  ('App Updates', 'app-updates', 'Latest features and improvements', 'bg-blue-100 text-blue-700', 'Smartphone');

-- Newsletter subscribers (optional)
CREATE TABLE newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  subscribed_at timestamp with time zone DEFAULT now(),
  confirmed boolean DEFAULT false,
  confirmation_token text
);

-- Post views tracking (for analytics)
CREATE TABLE post_views (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES blog_posts(id) ON DELETE CASCADE,
  ip_address inet,
  user_agent text,
  viewed_at timestamp with time zone DEFAULT now()
);

-- Indexes for better performance
CREATE INDEX idx_blog_posts_published ON blog_posts(published, published_at DESC) WHERE published = true;
CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX idx_blog_posts_category ON blog_posts(category);
CREATE INDEX idx_blog_posts_featured ON blog_posts(featured, published_at DESC) WHERE featured = true AND published = true;
CREATE INDEX idx_blog_posts_tags ON blog_posts USING gin(tags);
CREATE INDEX idx_blog_images_post_id ON blog_images(post_id);
CREATE INDEX idx_post_views_post_id ON post_views(post_id);

-- Enable Row Level Security (RLS)
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_views ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Blog Posts: Public can read published posts
CREATE POLICY "Public can read published posts" ON blog_posts
  FOR SELECT USING (published = true);

-- Blog Posts: Authenticated users can manage all posts (for admin)
CREATE POLICY "Authenticated users can manage posts" ON blog_posts
  FOR ALL USING (auth.role() = 'authenticated');

-- Blog Images: Public can read images for published posts
CREATE POLICY "Public can read images for published posts" ON blog_images
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM blog_posts
      WHERE blog_posts.id = blog_images.post_id
      AND blog_posts.published = true
    )
  );

-- Blog Images: Authenticated users can manage all images
CREATE POLICY "Authenticated users can manage images" ON blog_images
  FOR ALL USING (auth.role() = 'authenticated');

-- Categories: Public can read all categories
CREATE POLICY "Public can read categories" ON blog_categories
  FOR SELECT TO public USING (true);

-- Categories: Authenticated users can manage categories
CREATE POLICY "Authenticated users can manage categories" ON blog_categories
  FOR ALL USING (auth.role() = 'authenticated');

-- Newsletter: Anyone can subscribe
CREATE POLICY "Anyone can subscribe to newsletter" ON newsletter_subscribers
  FOR INSERT WITH CHECK (true);

-- Newsletter: Authenticated users can manage subscribers
CREATE POLICY "Authenticated users can manage subscribers" ON newsletter_subscribers
  FOR ALL USING (auth.role() = 'authenticated');

-- Post Views: Anyone can insert views (for analytics)
CREATE POLICY "Anyone can track views" ON post_views
  FOR INSERT WITH CHECK (true);

-- Post Views: Authenticated users can read views
CREATE POLICY "Authenticated users can read views" ON post_views
  FOR SELECT USING (auth.role() = 'authenticated');

-- Functions to update timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_blog_posts_updated_at BEFORE UPDATE ON blog_posts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to update post count in categories
CREATE OR REPLACE FUNCTION update_category_post_count()
RETURNS TRIGGER AS $$
BEGIN
    -- Update post count for the category
    UPDATE blog_categories
    SET post_count = (
        SELECT COUNT(*)
        FROM blog_posts
        WHERE category = blog_categories.slug
        AND published = true
    )
    WHERE slug = COALESCE(NEW.category, OLD.category);

    RETURN COALESCE(NEW, OLD);
END;
$$ language 'plpgsql';

CREATE TRIGGER update_category_count_on_post_change
    AFTER INSERT OR UPDATE OR DELETE ON blog_posts
    FOR EACH ROW EXECUTE FUNCTION update_category_post_count();

-- Storage bucket for blog images (run this in Supabase Dashboard > Storage)
-- INSERT INTO storage.buckets (id, name, public) VALUES ('blog-images', 'blog-images', true);

-- Storage policies for blog-images bucket
-- CREATE POLICY "Public can view blog images" ON storage.objects
--   FOR SELECT USING (bucket_id = 'blog-images');

-- CREATE POLICY "Authenticated users can upload blog images" ON storage.objects
--   FOR INSERT WITH CHECK (bucket_id = 'blog-images' AND auth.role() = 'authenticated');

-- CREATE POLICY "Authenticated users can delete blog images" ON storage.objects
--   FOR DELETE USING (bucket_id = 'blog-images' AND auth.role() = 'authenticated');