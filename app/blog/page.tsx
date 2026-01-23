import { Suspense } from "react"
import Link from "next/link"
import { blogPosts, getPaginatedPosts } from "@/lib/blog-data"
import { BlogCard } from "@/components/blog-card"
import { BlogPagination } from "@/components/blog-pagination"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "Blog | Prem - Full Stack Developer",
  description: "Articles about web development, React, Next.js, TypeScript, and modern software engineering practices.",
}

interface BlogPageProps {
  searchParams: { page?: string }
}

export default function BlogPage({ searchParams }: BlogPageProps) {
  const params = searchParams
  const currentPage = Number(params.page) || 1
  const { posts, totalPages, totalPosts, hasNextPage, hasPrevPage } = getPaginatedPosts(currentPage)
  
  const featuredPost = currentPage === 1 ? blogPosts[0] : null
  const displayPosts = currentPage === 1 ? posts.slice(1) : posts

  return (
    <div className="min-h-screen bg-background">
      <ThemeToggle />
      
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Portfolio
            </Button>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{totalPosts} Articles</span>
            <span className="text-sm text-muted-foreground">Page {currentPage} of {totalPages}</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary">
            Technical Writing
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
            Thoughts on <span className="text-primary">Code</span> & Craft
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            Sharing insights on web development, best practices, and lessons learned from building production applications.
          </p>
        </div>
      </section>

      {/* Featured Post - Only on first page */}
      {featuredPost && (
        <section className="max-w-6xl mx-auto px-4 pb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-border" />
            <span className="text-sm font-medium text-muted-foreground">Featured</span>
            <div className="h-px flex-1 bg-border" />
          </div>
          <BlogCard post={featuredPost} featured />
        </section>
      )}

      {/* All Posts */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold">
            {currentPage === 1 ? "All Articles" : `Articles - Page ${currentPage}`}
          </h2>
          {totalPages > 1 && (
            <p className="text-sm text-muted-foreground">
              Showing {displayPosts.length} of {totalPosts} articles
            </p>
          )}
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 pt-8 border-t border-border/50">
            <Suspense fallback={<div className="h-9" />}>
              <BlogPagination currentPage={currentPage} totalPages={totalPages} />
            </Suspense>
            
            {/* Quick Navigation */}
            <div className="flex items-center justify-center gap-4 mt-6">
              {hasPrevPage && (
                <Link 
                  href={`/blog?page=${currentPage - 1}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Previous Page
                </Link>
              )}
              {hasPrevPage && hasNextPage && (
                <span className="text-muted-foreground/50">|</span>
              )}
              {hasNextPage && (
                <Link 
                  href={`/blog?page=${currentPage + 1}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Next Page
                </Link>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>More articles coming soon. Follow me on social media for updates.</p>
        </div>
      </footer>
    </div>
  )
}
