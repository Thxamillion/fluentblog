import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, User, Share2, Bookmark, ThumbsUp, Eye } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { formatDate } from '@/lib/utils'
import { siteConfig } from '@/config/site.config'

// Mock data - will be replaced with Supabase query
const mockPosts = [
  {
    id: '1',
    title: 'Master Spanish Subjunctive Mood in 30 Days',
    slug: 'master-spanish-subjunctive-mood-30-days',
    excerpt: 'Learn the most challenging aspect of Spanish grammar with our proven step-by-step method. Perfect for intermediate learners ready to advance.',
    content: `# Master Spanish Subjunctive Mood in 30 Days

The Spanish subjunctive mood is often considered the most challenging aspect of Spanish grammar for English speakers. Unlike English, which has a relatively simple subjunctive, Spanish uses the subjunctive extensively in everyday conversation.

## What is the Subjunctive Mood?

The subjunctive mood expresses doubt, emotion, desire, hypothetical situations, or actions that haven't yet occurred. It's used in dependent clauses that are introduced by certain triggers.

### Common Subjunctive Triggers

1. **Doubt and Uncertainty**
   - Dudo que... (I doubt that...)
   - No creo que... (I don't think that...)
   - Es posible que... (It's possible that...)

2. **Emotions**
   - Me alegra que... (I'm happy that...)
   - Espero que... (I hope that...)
   - Temo que... (I fear that...)

3. **Desires and Requests**
   - Quiero que... (I want that...)
   - Es importante que... (It's important that...)
   - Recomiendo que... (I recommend that...)

## The 30-Day Learning Plan

### Week 1: Foundation
- Days 1-3: Learn present subjunctive conjugations
- Days 4-5: Practice with doubt expressions
- Days 6-7: Review and consolidate

### Week 2: Emotions and Desires
- Days 8-10: Subjunctive with emotion verbs
- Days 11-12: Subjunctive with desire expressions
- Days 13-14: Combined practice

### Week 3: Advanced Usage
- Days 15-17: Imperfect subjunctive
- Days 18-19: Subjunctive in if-clauses
- Days 20-21: Subjunctive with time expressions

### Week 4: Mastery
- Days 22-24: Complex sentence structures
- Days 25-26: Conversational practice
- Days 27-28: Written exercises
- Days 29-30: Final assessment and review

## Practical Examples

Let's look at some real-world examples:

**Doubt:**
- *Dudo que llueva mañana.* (I doubt it will rain tomorrow.)

**Emotion:**
- *Me alegra que hayas venido.* (I'm happy you came.)

**Desire:**
- *Quiero que estudies más.* (I want you to study more.)

## Tips for Success

1. **Practice daily** - Even 15 minutes makes a difference
2. **Use flashcards** for conjugation patterns
3. **Listen to native speakers** using subjunctive
4. **Write sentences** using different triggers
5. **Don't be afraid to make mistakes**

## Conclusion

Mastering the Spanish subjunctive takes time and practice, but with a structured approach, you can become confident in its use within 30 days. Remember, the key is consistent practice and understanding the underlying concepts rather than memorizing every rule.

Start today, and in a month, you'll be amazed at your progress!`,
    featured_image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80',
    seo_title: 'Master Spanish Subjunctive Mood in 30 Days - Complete Guide',
    meta_description: 'Learn the most challenging aspect of Spanish grammar with our proven step-by-step method. Perfect for intermediate learners ready to advance.',
    category: 'grammar-tips',
    tags: ['spanish', 'grammar', 'subjunctive', 'intermediate'],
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
  }
]

async function getPost(slug: string) {
  // Mock implementation - will be replaced with Supabase query
  const post = mockPosts.find(p => p.slug === slug)
  if (!post) return null
  return post
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPost(params.slug)

  if (!post) {
    return {
      title: 'Post Not Found | ' + siteConfig.name,
    }
  }

  return {
    title: post.seo_title || post.title,
    description: post.meta_description || post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt || '',
      url: `${siteConfig.url}/${post.slug}`,
      type: 'article',
      publishedTime: post.published_at || undefined,
      authors: [siteConfig.name],
      images: post.featured_image ? [
        {
          url: post.featured_image,
          width: 1200,
          height: 630,
          alt: post.title,
        }
      ] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt || '',
      images: post.featured_image ? [post.featured_image] : [],
      site: siteConfig.seo.twitterHandle,
    },
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug)

  if (!post) {
    notFound()
  }

  const categoryColors: Record<string, string> = {
    'grammar-tips': 'bg-primary/20 text-primary-700',
    'vocabulary': 'bg-green-100 text-green-700',
    'cultural-insights': 'bg-purple-100 text-purple-700',
    'study-methods': 'bg-orange-100 text-orange-700',
    'app-updates': 'bg-blue-100 text-blue-700',
  }

  const difficultyColors: Record<string, string> = {
    'Beginner': 'bg-green-100 text-green-700',
    'Intermediate': 'bg-orange-100 text-orange-700',
    'Advanced': 'bg-red-100 text-red-700',
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Header Section */}
        <section className="section-padding bg-gradient-to-br from-white to-gray-50">
          <div className="container max-w-container mx-auto px-6">
            {/* Back Button */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft size={16} />
              Back to Blog
            </Link>

            {/* Post Header */}
            <div className="max-w-4xl mx-auto">
              {/* Meta Badges */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Badge
                  variant="category"
                  className={categoryColors[post.category] || 'bg-gray-100 text-gray-700'}
                >
                  {post.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </Badge>

                {post.difficulty_level && (
                  <Badge
                    variant="category"
                    className={difficultyColors[post.difficulty_level]}
                  >
                    {post.difficulty_level}
                  </Badge>
                )}

                {post.language_focus && (
                  <Badge variant="secondary">
                    📚 {post.language_focus}
                  </Badge>
                )}

                {post.ai_generated && (
                  <Badge variant="secondary">
                    🤖 AI Generated
                  </Badge>
                )}
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {post.title}
              </h1>

              {/* Excerpt */}
              {post.excerpt && (
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  {post.excerpt}
                </p>
              )}

              {/* Meta Information */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 mb-8">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>{formatDate(post.published_at!)}</span>
                </div>

                {post.reading_time_minutes && (
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    <span>{post.reading_time_minutes} min read</span>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <Eye size={16} />
                  <span>{post.view_count.toLocaleString()} views</span>
                </div>

                <div className="flex items-center gap-2">
                  <ThumbsUp size={16} />
                  <span>{post.likes_count} likes</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <Button variant="outline" size="sm">
                  <Share2 size={16} />
                  Share
                </Button>
                <Button variant="outline" size="sm">
                  <Bookmark size={16} />
                  Save
                </Button>
                <Button variant="outline" size="sm">
                  <ThumbsUp size={16} />
                  Like
                </Button>
              </div>

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" size="sm">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Featured Image */}
        {post.featured_image && (
          <section className="py-8">
            <div className="container max-w-4xl mx-auto px-6">
              <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden">
                <Image
                  src={post.featured_image}
                  alt={post.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </section>
        )}

        {/* Article Content */}
        <article className="section-padding">
          <div className="container max-w-4xl mx-auto px-6">
            <div className="prose prose-lg prose-gray max-w-none">
              {/* Convert markdown-like content to JSX - simplified version */}
              <div className="space-y-6">
                {post.content.split('\n\n').map((paragraph, index) => {
                  if (paragraph.startsWith('# ')) {
                    return (
                      <h1 key={index} className="text-3xl font-bold text-gray-900 mt-8 mb-4">
                        {paragraph.replace('# ', '')}
                      </h1>
                    )
                  } else if (paragraph.startsWith('## ')) {
                    return (
                      <h2 key={index} className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                        {paragraph.replace('## ', '')}
                      </h2>
                    )
                  } else if (paragraph.startsWith('### ')) {
                    return (
                      <h3 key={index} className="text-xl font-bold text-gray-900 mt-6 mb-3">
                        {paragraph.replace('### ', '')}
                      </h3>
                    )
                  } else if (paragraph.includes('**')) {
                    return (
                      <p key={index} className="text-gray-600 leading-relaxed">
                        {paragraph.split('**').map((part, partIndex) => (
                          partIndex % 2 === 1 ? (
                            <strong key={partIndex} className="font-semibold text-gray-900">{part}</strong>
                          ) : (
                            part
                          )
                        ))}
                      </p>
                    )
                  } else if (paragraph.includes('*') && !paragraph.includes('**')) {
                    return (
                      <p key={index} className="text-gray-600 leading-relaxed italic">
                        {paragraph.replace(/\*/g, '')}
                      </p>
                    )
                  } else if (paragraph.trim() !== '') {
                    return (
                      <p key={index} className="text-gray-600 leading-relaxed">
                        {paragraph}
                      </p>
                    )
                  }
                  return null
                })}
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-12 p-8 bg-gray-50 rounded-2xl text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Ready to Master {post.language_focus}?
              </h3>
              <p className="text-gray-600 mb-6">
                Join thousands of learners using Fluent Diary to accelerate their language learning journey.
              </p>
              <Button size="lg" className="gap-2">
                <User size={20} />
                Try Fluent Diary Free
                <ArrowLeft size={16} className="rotate-180" />
              </Button>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}