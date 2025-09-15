'use client'

import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { PostCard } from '@/components/blog/PostCard'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { BookOpen, Users, TrendingUp, Star, ArrowRight } from 'lucide-react'
import { siteConfig } from '@/config/site.config'

// Mock data for development - will be replaced with real Supabase data
const mockPosts = [
  {
    id: '1',
    title: 'Master Spanish Subjunctive Mood in 30 Days',
    slug: 'master-spanish-subjunctive-mood-30-days',
    excerpt: 'Learn the most challenging aspect of Spanish grammar with our proven step-by-step method. Perfect for intermediate learners ready to advance.',
    content: '',
    featured_image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    seo_title: null,
    meta_description: null,
    category: 'grammar-tips',
    tags: ['spanish', 'grammar', 'subjunctive'],
    difficulty_level: 'Intermediate' as const,
    language_focus: 'Spanish',
    published: true,
    featured: true,
    published_at: '2024-09-10T10:00:00Z',
    ai_generated: false,
    ai_prompt: null,
    ai_model: null,
    reading_time_minutes: 8,
    view_count: 1250,
    likes_count: 89,
    created_at: '2024-09-10T10:00:00Z',
    updated_at: '2024-09-10T10:00:00Z',
  },
  {
    id: '2',
    title: 'Building Your French Vocabulary: 1000 Essential Words',
    slug: 'building-french-vocabulary-1000-essential-words',
    excerpt: 'Discover the most frequently used French words and phrases that will boost your conversational skills instantly.',
    content: '',
    featured_image: 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&w=800&q=80',
    seo_title: null,
    meta_description: null,
    category: 'vocabulary',
    tags: ['french', 'vocabulary', 'words'],
    difficulty_level: 'Beginner' as const,
    language_focus: 'French',
    published: true,
    featured: false,
    published_at: '2024-09-08T14:30:00Z',
    ai_generated: false,
    ai_prompt: null,
    ai_model: null,
    reading_time_minutes: 12,
    view_count: 892,
    likes_count: 64,
    created_at: '2024-09-08T14:30:00Z',
    updated_at: '2024-09-08T14:30:00Z',
  },
  {
    id: '3',
    title: 'Cultural Insights: Understanding German Business Etiquette',
    slug: 'german-business-etiquette-cultural-insights',
    excerpt: 'Navigate German business culture with confidence. Learn the unwritten rules and customs that will help you succeed.',
    content: '',
    featured_image: 'https://images.unsplash.com/photo-1527769929977-c341ee9f2033?auto=format&fit=crop&w=800&q=80',
    seo_title: null,
    meta_description: null,
    category: 'cultural-insights',
    tags: ['german', 'culture', 'business'],
    difficulty_level: 'Advanced' as const,
    language_focus: 'German',
    published: true,
    featured: false,
    published_at: '2024-09-05T09:15:00Z',
    ai_generated: false,
    ai_prompt: null,
    ai_model: null,
    reading_time_minutes: 6,
    view_count: 654,
    likes_count: 42,
    created_at: '2024-09-05T09:15:00Z',
    updated_at: '2024-09-05T09:15:00Z',
  }
]

export default function HomePage() {
  const featuredPosts = mockPosts.filter(post => post.featured)
  const recentPosts = mockPosts.filter(post => !post.featured)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section - LinguaLeap style */}
        <section className="bg-white px-6 py-20">
          <div className="mx-auto grid max-w-[1200px] items-center gap-16 md:grid-cols-2">
            <div className="flex flex-col items-start gap-6 text-left">
              <h1 className="text-5xl font-bold leading-[56px]">
                Master Any Language with Expert Insights
              </h1>
              <p className="text-lg text-gray-600">
                {siteConfig.description}. Join thousands of learners accelerating their language journey with proven strategies and cultural insights.
              </p>
              <Button size="lg" className="gap-2 bg-[#6366f1] hover:bg-[#5855eb]">
                <BookOpen size={20} />
                Start your Journey
                <ArrowRight size={16} />
              </Button>
            </div>
            <div
              className="aspect-square w-full rounded-2xl bg-cover bg-center shadow-lg md:aspect-auto md:h-full"
              style={{
                backgroundImage: 'url("https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80")',
                minHeight: '400px'
              }}
            />
          </div>
        </section>

        {/* Latest Articles Section */}
        <section className="px-6 py-20">
          <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-12">
            <div className="text-center">
              <h2 className="text-4xl font-bold">Latest Articles</h2>
              <p className="mt-4 text-xl text-gray-600">Stay up-to-date with our newest language learning content.</p>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {mockPosts.map((post) => (
                <Link key={post.id} href={`/${post.slug}`}>
                  <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-md transition-shadow hover:shadow-xl cursor-pointer">
                    <div
                      className="aspect-video w-full rounded-lg bg-cover bg-center"
                      style={{ backgroundImage: `url("${post.featured_image}")` }}
                    />
                    <div className="flex flex-col gap-2">
                      <Badge
                        variant="category"
                        size="sm"
                        className="w-fit rounded-full bg-[#6366f1]/20 px-3 py-1 text-sm font-medium text-[#6366f1]"
                      >
                        {post.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </Badge>
                      <h3 className="text-lg font-semibold">{post.title}</h3>
                      <p className="text-base text-gray-600">{post.excerpt}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Topics Section */}
        <section className="px-6 py-20">
          <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-12">
            <div className="text-center">
              <h2 className="text-4xl font-bold">Popular Topics</h2>
              <p className="mt-4 text-xl text-gray-600">Explore categories to find articles that interest you the most.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {siteConfig.blog.categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/category/${category.slug}`}
                  className="rounded-xl bg-[#6366f1]/20 px-5 py-2 text-base font-medium text-[#6366f1] shadow-sm transition-colors hover:bg-[#6366f1]/30"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  )
}
