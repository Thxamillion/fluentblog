export const siteConfig = {
  name: "Fluent Diary Blog",
  description: "Language learning tips, insights, and resources to help you become fluent faster",
  url: "https://fluentdiray.com",

  // Branding - matches Fluent Diary design
  branding: {
    primaryColor: "#6366f1", // Indigo
    logo: "/fluent-logo.svg",
    favicon: "/favicon.ico"
  },

  // Content categories for language learning
  blog: {
    categories: [
      {
        name: "Grammar Tips",
        slug: "grammar-tips",
        description: "Master grammar rules and structures",
        color: "bg-primary/20 text-primary-700"
      },
      {
        name: "Vocabulary Building",
        slug: "vocabulary",
        description: "Expand your word knowledge effectively",
        color: "bg-success/20 text-success-700"
      },
      {
        name: "Cultural Insights",
        slug: "cultural-insights",
        description: "Understand the culture behind the language",
        color: "bg-purple-100 text-purple-700"
      },
      {
        name: "Study Methods",
        slug: "study-methods",
        description: "Proven techniques for faster learning",
        color: "bg-orange-100 text-orange-700"
      },
      {
        name: "App Updates",
        slug: "app-updates",
        description: "Latest features and improvements",
        color: "bg-blue-100 text-blue-700"
      }
    ],
    postsPerPage: 12,
    enableComments: true
  },

  // Language learning specific settings
  languages: {
    supported: ["Spanish", "French", "German", "Italian", "Portuguese"],
    difficultyLevels: ["Beginner", "Intermediate", "Advanced"]
  },

  // Features toggle
  features: {
    aiGeneration: false,  // Start false, enable later
    newsletter: true,
    analytics: true,
    search: true
  },

  // SEO configuration
  seo: {
    defaultTitle: "Fluent Diary - Language Learning Blog",
    defaultDescription: "Expert tips, insights, and resources to accelerate your language learning journey. From grammar guides to cultural insights.",
    twitterHandle: "@fluentdiary",
    ogImage: "/og-image.jpg"
  },

  // Contact & social
  contact: {
    email: "hello@fluentdiray.com",
    twitter: "https://twitter.com/fluentdiary",
    instagram: "https://instagram.com/fluentdiary"
  },

  // Navigation structure
  navigation: {
    main: [
      { name: "Home", href: "/" },
      { name: "Categories", href: "/categories" },
      { name: "About", href: "/about" },
      { name: "Contact", href: "/contact" }
    ],
    footer: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Back to Fluent App", href: "https://fluentdiray.com", external: true }
    ]
  }
} as const;

export type SiteConfig = typeof siteConfig;