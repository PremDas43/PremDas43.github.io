export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  date: string
  readTime: string
  category: string
  image: string
  tags: string[]
}

export const blogPosts: BlogPost[] = [
  {
    id: "building-scalable-react-apps",
    title: "Building Scalable React Applications with Modern Architecture",
    excerpt: "Learn how to structure your React applications for scalability using modern patterns like feature-based architecture, custom hooks, and state management best practices.",
    content: `
# Building Scalable React Applications

When building React applications that need to scale, architecture decisions made early can have lasting impacts on maintainability and developer experience.

## Feature-Based Architecture

Instead of organizing by file type (components/, hooks/, utils/), organize by feature:

\`\`\`
src/
  features/
    auth/
      components/
      hooks/
      api/
      index.ts
    dashboard/
      components/
      hooks/
      api/
      index.ts
\`\`\`

## Custom Hooks for Business Logic

Extract complex logic into custom hooks to keep components clean and focused on rendering.

## State Management

For most applications, a combination of React Query for server state and Zustand for client state provides an excellent developer experience.

The key is to keep your state as close to where it's used as possible, and only lift it up when truly necessary.
    `,
    date: "2024-01-15",
    readTime: "8 min read",
    category: "React",
    image: "/images/blog/react-architecture.jpg",
    tags: ["React", "Architecture", "Best Practices"]
  },
  {
    id: "nextjs-15-features",
    title: "What's New in Next.js 15: A Deep Dive",
    excerpt: "Explore the latest features in Next.js 15 including improved caching, server actions enhancements, and the new compiler optimizations.",
    content: `
# What's New in Next.js 15

Next.js 15 brings significant improvements to the developer experience and application performance.

## Improved Caching

The new caching system provides more granular control over how your data is cached and revalidated.

## Server Actions Enhancements

Server Actions are now more powerful with better error handling and the ability to return more complex data structures.

## Turbopack Improvements

Turbopack continues to mature, offering faster build times and better hot module replacement.

These features make Next.js 15 the most powerful version yet for building production-ready applications.
    `,
    date: "2024-01-10",
    readTime: "6 min read",
    category: "Next.js",
    image: "/images/blog/nextjs-15.jpg",
    tags: ["Next.js", "React", "Web Development"]
  },
  {
    id: "typescript-advanced-patterns",
    title: "Advanced TypeScript Patterns for Better Code",
    excerpt: "Master advanced TypeScript patterns including discriminated unions, conditional types, and template literal types to write more type-safe code.",
    content: `
# Advanced TypeScript Patterns

TypeScript's type system is incredibly powerful. Let's explore some advanced patterns.

## Discriminated Unions

Perfect for handling different states in your application:

\`\`\`typescript
type Result<T> = 
  | { status: 'success'; data: T }
  | { status: 'error'; error: string }
  | { status: 'loading' }
\`\`\`

## Conditional Types

Create types that change based on conditions:

\`\`\`typescript
type ApiResponse<T> = T extends Array<infer U> 
  ? { items: U[]; total: number }
  : { item: T }
\`\`\`

## Template Literal Types

Build string types programmatically for API routes, event names, and more.

These patterns will help you catch bugs at compile time rather than runtime.
    `,
    date: "2024-01-05",
    readTime: "10 min read",
    category: "TypeScript",
    image: "/images/blog/typescript-patterns.jpg",
    tags: ["TypeScript", "JavaScript", "Programming"]
  },
  {
    id: "tailwind-css-best-practices",
    title: "Tailwind CSS Best Practices for Production Apps",
    excerpt: "Learn how to effectively use Tailwind CSS in production applications, including component extraction, custom utilities, and performance optimization.",
    content: `
# Tailwind CSS Best Practices

Tailwind CSS is incredibly productive, but there are patterns that make it even better.

## Component Extraction

Don't repeat yourself. Extract repeated patterns into components:

\`\`\`tsx
function Badge({ children, variant }) {
  return (
    <span className={cn(
      "px-2 py-1 rounded-full text-sm font-medium",
      variants[variant]
    )}>
      {children}
    </span>
  )
}
\`\`\`

## Custom Utilities

Extend Tailwind with your own utilities when needed, but prefer composition first.

## Performance

Use Tailwind's built-in purging to keep your CSS bundle small in production.

Following these practices will help you build maintainable and performant applications.
    `,
    date: "2023-12-28",
    readTime: "7 min read",
    category: "CSS",
    image: "/images/blog/tailwind-css.jpg",
    tags: ["Tailwind CSS", "CSS", "Web Development"]
  },
  {
    id: "api-design-rest-graphql",
    title: "API Design: REST vs GraphQL in 2024",
    excerpt: "A comprehensive comparison of REST and GraphQL for modern web applications, including when to use each and hybrid approaches.",
    content: `
# API Design: REST vs GraphQL

Choosing the right API paradigm depends on your specific use case.

## When to Use REST

- Simple CRUD operations
- Caching requirements
- Team familiarity
- Standard HTTP semantics

## When to Use GraphQL

- Complex, nested data requirements
- Multiple client types (web, mobile, etc.)
- Rapid iteration on data requirements
- Real-time subscriptions

## Hybrid Approaches

Many successful applications use both, with REST for simple operations and GraphQL for complex queries.

The best choice depends on your team, your data, and your clients.
    `,
    date: "2023-12-20",
    readTime: "9 min read",
    category: "Backend",
    image: "/images/blog/api-design.jpg",
    tags: ["API", "REST", "GraphQL", "Backend"]
  },
  {
    id: "performance-optimization-web",
    title: "Web Performance Optimization: A Practical Guide",
    excerpt: "Practical techniques for improving web performance including code splitting, lazy loading, image optimization, and Core Web Vitals improvements.",
    content: `
# Web Performance Optimization

Performance directly impacts user experience and conversion rates.

## Core Web Vitals

Focus on these three metrics:
- **LCP** (Largest Contentful Paint): Load time
- **FID** (First Input Delay): Interactivity
- **CLS** (Cumulative Layout Shift): Visual stability

## Code Splitting

Only load the code users need:

\`\`\`tsx
const Dashboard = lazy(() => import('./Dashboard'))
\`\`\`

## Image Optimization

Use modern formats (WebP, AVIF), proper sizing, and lazy loading.

## Caching Strategies

Implement effective caching at multiple levels: browser, CDN, and application.

Small improvements compound into significant user experience gains.
    `,
    date: "2023-12-15",
    readTime: "11 min read",
    category: "Performance",
    image: "/images/blog/performance.jpg",
    tags: ["Performance", "Web Development", "Optimization"]
  },
  {
    id: "authentication-jwt-sessions",
    title: "Authentication Deep Dive: JWT vs Sessions",
    excerpt: "Understanding the trade-offs between JWT and session-based authentication for modern web applications.",
    content: `
# Authentication: JWT vs Sessions

Choosing the right authentication strategy is crucial for security and user experience.

## JWT (JSON Web Tokens)

Stateless tokens that contain user information, signed cryptographically.

## Session-Based Authentication

Server-side sessions stored in a database or cache like Redis.

## When to Use Each

Choose based on your architecture, scale, and security requirements.
    `,
    date: "2023-12-10",
    readTime: "8 min read",
    category: "Security",
    image: "/images/blog/auth.jpg",
    tags: ["Authentication", "Security", "Backend"]
  },
  {
    id: "react-server-components",
    title: "Mastering React Server Components",
    excerpt: "A comprehensive guide to React Server Components and how they change the way we build React applications.",
    content: `
# Mastering React Server Components

React Server Components represent a paradigm shift in how we build React applications.

## What Are Server Components?

Components that render on the server and send HTML to the client.

## Benefits

- Smaller bundle sizes
- Direct database access
- Improved performance

## Best Practices

Learn when to use server vs client components effectively.
    `,
    date: "2023-12-05",
    readTime: "12 min read",
    category: "React",
    image: "/images/blog/rsc.jpg",
    tags: ["React", "Server Components", "Next.js"]
  },
  {
    id: "database-optimization-postgresql",
    title: "PostgreSQL Performance Optimization Tips",
    excerpt: "Essential techniques for optimizing PostgreSQL database performance including indexing, query optimization, and connection pooling.",
    content: `
# PostgreSQL Performance Optimization

Database performance is critical for application responsiveness.

## Indexing Strategies

Create the right indexes for your query patterns.

## Query Optimization

Use EXPLAIN ANALYZE to understand and optimize your queries.

## Connection Pooling

Implement connection pooling to handle high traffic efficiently.
    `,
    date: "2023-11-28",
    readTime: "9 min read",
    category: "Database",
    image: "/images/blog/postgresql.jpg",
    tags: ["PostgreSQL", "Database", "Performance"]
  },
  {
    id: "testing-react-applications",
    title: "Testing React Applications: A Complete Guide",
    excerpt: "Learn how to effectively test React applications using Jest, React Testing Library, and Playwright for end-to-end testing.",
    content: `
# Testing React Applications

A comprehensive testing strategy ensures application reliability.

## Unit Testing

Test individual components and functions in isolation.

## Integration Testing

Test how components work together.

## End-to-End Testing

Test complete user flows with tools like Playwright.
    `,
    date: "2023-11-20",
    readTime: "10 min read",
    category: "Testing",
    image: "/images/blog/testing.jpg",
    tags: ["Testing", "React", "Jest", "Playwright"]
  },
  {
    id: "state-management-2024",
    title: "State Management in 2024: What to Choose",
    excerpt: "An overview of modern state management solutions including Zustand, Jotai, Redux Toolkit, and React Query.",
    content: `
# State Management in 2024

The state management landscape has evolved significantly.

## Server State vs Client State

Understanding the difference is key to choosing the right tools.

## Modern Solutions

- Zustand for simple client state
- React Query for server state
- Jotai for atomic state

## Making the Right Choice

Choose based on your application's complexity and team familiarity.
    `,
    date: "2023-11-15",
    readTime: "7 min read",
    category: "React",
    image: "/images/blog/state-management.jpg",
    tags: ["React", "State Management", "Zustand"]
  },
  {
    id: "css-in-js-vs-tailwind",
    title: "CSS-in-JS vs Tailwind: Making the Right Choice",
    excerpt: "A detailed comparison of CSS-in-JS libraries like styled-components and Emotion versus utility-first CSS with Tailwind.",
    content: `
# CSS-in-JS vs Tailwind

Styling approaches have trade-offs worth understanding.

## CSS-in-JS Benefits

- Co-located styles
- Dynamic styling
- Full JavaScript power

## Tailwind Benefits

- No runtime overhead
- Consistent design system
- Rapid development

## Conclusion

Both are valid choices depending on your project needs.
    `,
    date: "2023-11-10",
    readTime: "6 min read",
    category: "CSS",
    image: "/images/blog/css-comparison.jpg",
    tags: ["CSS", "Tailwind", "styled-components"]
  },
  {
    id: "docker-for-developers",
    title: "Docker for Web Developers: Getting Started",
    excerpt: "A practical introduction to Docker for web developers, including containerization basics, Docker Compose, and deployment strategies.",
    content: `
# Docker for Web Developers

Containerization simplifies development and deployment workflows.

## Why Docker?

Consistent environments across development and production.

## Docker Compose

Define multi-container applications easily.

## Best Practices

Keep images small, use multi-stage builds, and implement proper caching.
    `,
    date: "2023-11-05",
    readTime: "8 min read",
    category: "DevOps",
    image: "/images/blog/docker.jpg",
    tags: ["Docker", "DevOps", "Deployment"]
  }
]

export const POSTS_PER_PAGE = 6

export function getPaginatedPosts(page: number) {
  const startIndex = (page - 1) * POSTS_PER_PAGE
  const endIndex = startIndex + POSTS_PER_PAGE
  const paginatedPosts = blogPosts.slice(startIndex, endIndex)
  const totalPages = Math.ceil(blogPosts.length / POSTS_PER_PAGE)
  
  return {
    posts: paginatedPosts,
    totalPages,
    currentPage: page,
    totalPosts: blogPosts.length,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1
  }
}
