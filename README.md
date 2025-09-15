# Fluent Diary Blog

A modern, SEO-optimized blog system built for the Fluent Diary language learning app. Features a clean design that matches the main app, AI-ready architecture, and powerful content management capabilities.

![Fluent Blog](https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80)

## 🚀 Features

### Core Features
- **Modern Design** - Matches Fluent Diary's design system perfectly
- **SEO Optimized** - Dynamic meta tags, structured data, and performance optimized
- **Responsive** - Mobile-first design that works on all devices
- **Fast Loading** - Built with Next.js 15 and optimized for performance

### Content Management
- **Admin Dashboard** - Intuitive interface for managing blog posts
- **Rich Text Editor** - Tiptap-powered editor for creating engaging content
- **Image Management** - Supabase Storage integration for images
- **Draft System** - Write and preview posts before publishing

### Language Learning Focused
- **Category System** - Grammar Tips, Vocabulary, Cultural Insights, Study Methods
- **Difficulty Levels** - Beginner, Intermediate, Advanced content labeling
- **Language Focus** - Tag posts by specific languages (Spanish, French, etc.)
- **Reading Time** - Automatic reading time calculation

### AI-Ready Architecture
- **AI Generation Support** - Built-in support for AI-generated content
- **Review Workflow** - Human review process for AI-generated posts
- **Automation Ready** - Designed for scheduled content generation

## 🛠 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS with custom design system
- **Database**: Supabase (PostgreSQL)
- **Storage**: Supabase Storage for images
- **Editor**: Tiptap for rich text editing
- **Deployment**: Vercel
- **Icons**: Lucide React

## 📁 Project Structure

```
fluent-blog/
├── app/                    # Next.js 15 App Router
│   ├── [slug]/            # Dynamic blog post pages
│   ├── admin/             # Admin dashboard
│   ├── layout.tsx         # Root layout with SEO
│   └── page.tsx           # Homepage with hero and posts
├── components/
│   ├── blog/              # Blog-specific components
│   ├── layout/            # Header, Footer components
│   └── ui/                # Reusable UI components
├── config/
│   └── site.config.ts     # Site configuration
├── lib/
│   ├── supabase.ts        # Database client and queries
│   └── utils.ts           # Utility functions
├── supabase/
│   └── schema.sql         # Database schema
└── styles/
    └── globals.css        # Global styles with design system
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Copy the environment template:

```bash
cp .env.example .env.local
```

Fill in your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### 3. Database Setup

1. Create a new Supabase project
2. Run the SQL schema from `supabase/schema.sql` in your Supabase SQL editor
3. Create a storage bucket named `blog-images` for image uploads

### 4. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your blog!

## 📝 Usage

### Pages Available
- **Homepage** (`/`) - Hero section with featured and recent posts
- **Individual Posts** (`/[slug]`) - Full blog post pages with SEO
- **Admin Dashboard** (`/admin`) - Content management interface

### Creating Content

1. Visit `/admin` for the admin dashboard
2. Click "New Post" to create content
3. Use the rich text editor to write engaging articles
4. Add categories, difficulty levels, and language focus
5. Upload featured images via Supabase Storage
6. Preview and publish when ready

### Customization

#### Design System
Modify `config/site.config.ts` to customize:
- Site name and description
- Categories and their colors
- Navigation structure
- SEO settings

#### Styling
Update `app/globals.css` and `tailwind.config.ts` to match your brand:
- Color palette
- Typography scale
- Component styles

## 🔧 Deployment

### Vercel Deployment

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial blog setup"
   git push origin main
   ```

2. **Connect to Vercel**:
   - Import your GitHub repository
   - Add environment variables
   - Deploy

3. **Configure Domain Rewrites** (for fluentdiray.com/blog/*):

   In your main app's `vercel.json`:
   ```json
   {
     "rewrites": [
       {
         "source": "/blog/:path*",
         "destination": "https://your-blog-url.vercel.app/:path*"
       }
     ]
   }
   ```

## 🎨 Design System

### Colors (Matching Fluent Diary)
- **Primary**: #6366f1 (Indigo)
- **Success**: #10b981 (Green)
- **Background**: #ffffff / #f9fafb
- **Text**: #1f2937 / #6b7280

### Typography
- **Hero**: 48px bold
- **Section**: 36px bold
- **Subtitle**: 20px
- **Body**: 16px

### Components
- **Cards**: 12px radius, subtle shadows
- **Badges**: 12px radius, colored backgrounds
- **Buttons**: 8px radius, hover animations

## 🤖 Future: AI Features

The blog is architected to support AI content generation:

### Database Ready
- `ai_generated` boolean field
- `ai_prompt` and `ai_model` tracking
- Review workflow support

### Planned API Structure
```
/api/ai/generate-content  # Generate new posts
/api/ai/generate-images   # Generate featured images
/api/admin/review         # Review AI content
```

## 🔄 Reusability

This blog system is designed to be easily copied and customized for other projects:

1. **Copy the entire project**
2. **Update `config/site.config.ts`** with new branding
3. **Modify colors in `tailwind.config.ts`**
4. **Connect to new Supabase instance**
5. **Deploy to new domain**

---

**Built with ❤️ for language learners using Fluent Diary**
