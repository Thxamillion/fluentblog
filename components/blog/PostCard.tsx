import Image from 'next/image'
import Link from 'next/link'
import { Clock, User, Calendar } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { formatDate, formatRelativeDate } from '@/lib/utils'
import { BlogPost } from '@/lib/supabase'

interface PostCardProps {
  post: BlogPost
  featured?: boolean
}

export function PostCard({ post, featured = false }: PostCardProps) {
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
    <Link href={`/${post.slug}`}>
      <Card
        hover={true}
        className={`group h-full ${featured ? 'md:col-span-2' : ''}`}
        padding="lg"
      >
        {/* Featured Image */}
        {post.featured_image && (
          <div className={`relative overflow-hidden rounded-lg mb-6 ${
            featured ? 'h-64' : 'h-48'
          }`}>
            <Image
              src={post.featured_image}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />

            {/* Category Badge Overlay */}
            <div className="absolute top-4 left-4">
              <Badge
                variant="category"
                size="sm"
                className={categoryColors[post.category] || 'bg-gray-100 text-gray-700'}
              >
                {post.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </Badge>
            </div>

            {/* Difficulty Badge */}
            {post.difficulty_level && (
              <div className="absolute top-4 right-4">
                <Badge
                  variant="category"
                  size="sm"
                  className={difficultyColors[post.difficulty_level]}
                >
                  {post.difficulty_level}
                </Badge>
              </div>
            )}
          </div>
        )}

        <CardHeader>
          {/* Categories and badges for posts without featured image */}
          {!post.featured_image && (
            <div className="flex items-center gap-2 mb-3">
              <Badge
                variant="category"
                size="sm"
                className={categoryColors[post.category] || 'bg-gray-100 text-gray-700'}
              >
                {post.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </Badge>

              {post.difficulty_level && (
                <Badge
                  variant="category"
                  size="sm"
                  className={difficultyColors[post.difficulty_level]}
                >
                  {post.difficulty_level}
                </Badge>
              )}
            </div>
          )}

          {/* Title */}
          <h3 className={`font-bold text-gray-900 leading-tight group-hover:text-primary transition-colors ${
            featured ? 'text-xl md:text-2xl' : 'text-lg'
          }`}>
            {post.title}
          </h3>
        </CardHeader>

        <CardContent>
          {/* Excerpt */}
          {post.excerpt && (
            <p className="text-gray-600 leading-relaxed mb-4">
              {post.excerpt}
            </p>
          )}

          {/* Language Focus */}
          {post.language_focus && (
            <div className="mb-4">
              <Badge variant="secondary" size="sm">
                📚 {post.language_focus}
              </Badge>
            </div>
          )}

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-4">
              {post.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="secondary" size="sm">
                  #{tag}
                </Badge>
              ))}
              {post.tags.length > 3 && (
                <Badge variant="secondary" size="sm">
                  +{post.tags.length - 3} more
                </Badge>
              )}
            </div>
          )}

          {/* Meta Information */}
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center gap-4">
              {/* Published Date */}
              <div className="flex items-center gap-1">
                <Calendar size={16} />
                <span>{formatRelativeDate(post.published_at!)}</span>
              </div>

              {/* Reading Time */}
              {post.reading_time_minutes && (
                <div className="flex items-center gap-1">
                  <Clock size={16} />
                  <span>{post.reading_time_minutes} min read</span>
                </div>
              )}
            </div>

            {/* View Count */}
            {post.view_count > 0 && (
              <div className="text-xs">
                {post.view_count} views
              </div>
            )}
          </div>

          {/* AI Generated Badge */}
          {post.ai_generated && (
            <div className="mt-3">
              <Badge variant="secondary" size="sm">
                🤖 AI Generated
              </Badge>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}