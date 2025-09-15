'use client'

import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Plus, Edit, Trash2, Eye, Calendar, Clock, TrendingUp } from 'lucide-react'
import { formatDate, formatRelativeDate } from '@/lib/utils'

// Mock data for admin dashboard
const mockPosts = [
  {
    id: '1',
    title: 'Master Spanish Subjunctive Mood in 30 Days',
    slug: 'master-spanish-subjunctive-mood-30-days',
    excerpt: 'Learn the most challenging aspect of Spanish grammar...',
    category: 'grammar-tips',
    difficulty_level: 'Intermediate',
    language_focus: 'Spanish',
    published: true,
    published_at: '2024-09-10T10:00:00Z',
    view_count: 1250,
    likes_count: 89,
    created_at: '2024-09-10T10:00:00Z',
    updated_at: '2024-09-10T10:00:00Z',
  },
  {
    id: '2',
    title: 'Building Your French Vocabulary: 1000 Essential Words',
    slug: 'building-french-vocabulary-1000-essential-words',
    excerpt: 'Discover the most frequently used French words...',
    category: 'vocabulary',
    difficulty_level: 'Beginner',
    language_focus: 'French',
    published: true,
    published_at: '2024-09-08T14:30:00Z',
    view_count: 892,
    likes_count: 64,
    created_at: '2024-09-08T14:30:00Z',
    updated_at: '2024-09-08T14:30:00Z',
  },
  {
    id: '3',
    title: 'Draft: Italian Grammar Fundamentals',
    slug: 'italian-grammar-fundamentals-draft',
    excerpt: 'A comprehensive guide to Italian grammar basics...',
    category: 'grammar-tips',
    difficulty_level: 'Beginner',
    language_focus: 'Italian',
    published: false,
    published_at: null,
    view_count: 0,
    likes_count: 0,
    created_at: '2024-09-12T09:00:00Z',
    updated_at: '2024-09-12T15:30:00Z',
  }
]

const mockStats = {
  totalPosts: 25,
  publishedPosts: 22,
  draftPosts: 3,
  totalViews: 45230,
  monthlyViews: 12450,
  totalLikes: 1890,
  avgReadingTime: 7.5
}

export default function AdminDashboard() {
  const [posts, setPosts] = useState(mockPosts)
  const [filter, setFilter] = useState<'all' | 'published' | 'draft'>('all')

  const filteredPosts = posts.filter(post => {
    if (filter === 'published') return post.published
    if (filter === 'draft') return !post.published
    return true
  })

  const categoryColors: Record<string, string> = {
    'grammar-tips': 'bg-primary/20 text-primary-700',
    'vocabulary': 'bg-green-100 text-green-700',
    'cultural-insights': 'bg-purple-100 text-purple-700',
    'study-methods': 'bg-orange-100 text-orange-700',
    'app-updates': 'bg-blue-100 text-blue-700',
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
        <div className="container max-w-container mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Blog Admin</h1>
              <p className="text-gray-600">Manage your blog content and settings</p>
            </div>
            <Button size="lg" className="gap-2">
              <Plus size={20} />
              New Post
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Posts</p>
                    <p className="text-2xl font-bold text-gray-900">{mockStats.totalPosts}</p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Edit className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Views</p>
                    <p className="text-2xl font-bold text-gray-900">{mockStats.totalViews.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                    <Eye className="w-6 h-6 text-success" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">This Month</p>
                    <p className="text-2xl font-bold text-gray-900">{mockStats.monthlyViews.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Avg. Reading Time</p>
                    <p className="text-2xl font-bold text-gray-900">{mockStats.avgReadingTime}min</p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Posts Management */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Blog Posts</CardTitle>
                <div className="flex items-center gap-2">
                  <Button
                    variant={filter === 'all' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setFilter('all')}
                  >
                    All ({mockStats.totalPosts})
                  </Button>
                  <Button
                    variant={filter === 'published' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setFilter('published')}
                  >
                    Published ({mockStats.publishedPosts})
                  </Button>
                  <Button
                    variant={filter === 'draft' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setFilter('draft')}
                  >
                    Drafts ({mockStats.draftPosts})
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <div className="space-y-4">
                {filteredPosts.map((post) => (
                  <div
                    key={post.id}
                    className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:shadow-sm transition-shadow"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{post.title}</h3>
                        <Badge
                          variant="category"
                          size="sm"
                          className={categoryColors[post.category]}
                        >
                          {post.category.replace('-', ' ')}
                        </Badge>
                        {!post.published && (
                          <Badge variant="secondary" size="sm">
                            Draft
                          </Badge>
                        )}
                      </div>

                      <p className="text-sm text-gray-600 mb-3 max-w-2xl">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <Calendar size={12} />
                          {post.published_at ? formatRelativeDate(post.published_at) : 'Not published'}
                        </div>
                        {post.published && (
                          <>
                            <div className="flex items-center gap-1">
                              <Eye size={12} />
                              {post.view_count} views
                            </div>
                            <div className="flex items-center gap-1">
                              <TrendingUp size={12} />
                              {post.likes_count} likes
                            </div>
                          </>
                        )}
                        <div>
                          {post.language_focus} · {post.difficulty_level}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      <Button variant="ghost" size="sm">
                        <Eye size={16} />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit size={16} />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50">
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              {filteredPosts.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <Edit size={48} className="mx-auto" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No posts found</h3>
                  <p className="text-gray-600 mb-6">
                    {filter === 'draft'
                      ? "You don't have any draft posts yet."
                      : filter === 'published'
                      ? "You don't have any published posts yet."
                      : "You don't have any posts yet."
                    }
                  </p>
                  <Button>
                    <Plus size={16} />
                    Create Your First Post
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <Card className="hover:shadow-card-hover transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Plus className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">New Article</h3>
                <p className="text-sm text-gray-600">Create a new blog post</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-card-hover transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Analytics</h3>
                <p className="text-sm text-gray-600">View detailed analytics</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-card-hover transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Edit className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Categories</h3>
                <p className="text-sm text-gray-600">Manage post categories</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}