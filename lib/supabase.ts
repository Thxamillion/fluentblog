import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Server-side client with service role key (for admin operations)
export const supabaseAdmin = createClient(
  supabaseUrl,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
)

// Database types
export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string
  featured_image: string | null
  seo_title: string | null
  meta_description: string | null
  category: string
  tags: string[] | null
  difficulty_level: 'Beginner' | 'Intermediate' | 'Advanced' | null
  language_focus: string | null
  published: boolean
  featured: boolean
  published_at: string | null
  ai_generated: boolean
  ai_prompt: string | null
  ai_model: string | null
  reading_time_minutes: number | null
  view_count: number
  likes_count: number
  created_at: string
  updated_at: string
}

export interface BlogImage {
  id: string
  post_id: string
  file_name: string
  file_path: string
  storage_key: string
  alt_text: string | null
  caption: string | null
  file_size: number | null
  width: number | null
  height: number | null
  mime_type: string | null
  is_featured: boolean
  created_at: string
}

export interface BlogCategory {
  id: string
  name: string
  slug: string
  description: string | null
  color: string | null
  icon: string | null
  post_count: number
  created_at: string
}

export interface NewsletterSubscriber {
  id: string
  email: string
  subscribed_at: string
  confirmed: boolean
  confirmation_token: string | null
}

// Helper functions for common queries
export const blogQueries = {
  // Get published posts with pagination
  async getPublishedPosts(page = 1, limit = 12) {
    const offset = (page - 1) * limit

    const { data, error, count } = await supabase
      .from('blog_posts')
      .select('*', { count: 'exact' })
      .eq('published', true)
      .order('published_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (error) throw error

    return {
      posts: data as BlogPost[],
      totalCount: count || 0,
      hasMore: (count || 0) > offset + limit
    }
  },

  // Get featured posts
  async getFeaturedPosts(limit = 3) {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('published', true)
      .eq('featured', true)
      .order('published_at', { ascending: false })
      .limit(limit)

    if (error) throw error
    return data as BlogPost[]
  },

  // Get post by slug
  async getPostBySlug(slug: string) {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .single()

    if (error) throw error
    return data as BlogPost
  },

  // Get posts by category
  async getPostsByCategory(categorySlug: string, page = 1, limit = 12) {
    const offset = (page - 1) * limit

    const { data, error, count } = await supabase
      .from('blog_posts')
      .select('*', { count: 'exact' })
      .eq('published', true)
      .eq('category', categorySlug)
      .order('published_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (error) throw error

    return {
      posts: data as BlogPost[],
      totalCount: count || 0,
      hasMore: (count || 0) > offset + limit
    }
  },

  // Get all categories
  async getCategories() {
    const { data, error } = await supabase
      .from('blog_categories')
      .select('*')
      .order('name')

    if (error) throw error
    return data as BlogCategory[]
  },

  // Search posts
  async searchPosts(query: string, page = 1, limit = 12) {
    const offset = (page - 1) * limit

    const { data, error, count } = await supabase
      .from('blog_posts')
      .select('*', { count: 'exact' })
      .eq('published', true)
      .or(`title.ilike.%${query}%, content.ilike.%${query}%, excerpt.ilike.%${query}%`)
      .order('published_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (error) throw error

    return {
      posts: data as BlogPost[],
      totalCount: count || 0,
      hasMore: (count || 0) > offset + limit
    }
  },

  // Increment view count
  async incrementViewCount(postId: string) {
    // Insert view record
    await supabase
      .from('post_views')
      .insert({ post_id: postId })

    // Update post view count
    const { error } = await supabase
      .rpc('increment_view_count', { post_id: postId })

    if (error && error.code !== 'PGRST116') { // Ignore "function not found" error
      // Fallback: manual increment
      await supabase
        .from('blog_posts')
        .update({ view_count: supabase.sql`view_count + 1` })
        .eq('id', postId)
    }
  }
}

// Admin functions (using service role)
export const adminQueries = {
  // Get all posts (including drafts)
  async getAllPosts() {
    const { data, error } = await supabaseAdmin
      .from('blog_posts')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data as BlogPost[]
  },

  // Create post
  async createPost(post: Partial<BlogPost>) {
    const { data, error } = await supabaseAdmin
      .from('blog_posts')
      .insert(post)
      .select()
      .single()

    if (error) throw error
    return data as BlogPost
  },

  // Update post
  async updatePost(id: string, updates: Partial<BlogPost>) {
    const { data, error } = await supabaseAdmin
      .from('blog_posts')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data as BlogPost
  },

  // Delete post
  async deletePost(id: string) {
    const { error } = await supabaseAdmin
      .from('blog_posts')
      .delete()
      .eq('id', id)

    if (error) throw error
  }
}