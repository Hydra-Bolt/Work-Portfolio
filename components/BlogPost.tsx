import Link from "next/link";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Typography } from "./ui/Typography";
import { Card } from "./ui/Card";
import { type BlogPost as BlogPostType } from "@/data/blogs";

interface BlogPostProps {
  post: BlogPostType;
}

export function BlogPost({ post }: BlogPostProps) {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const updatedDate = post.updatedAt ? new Date(post.updatedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }) : null;

  return (
    <article className="max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
          <li>
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
          </li>
          <li className="text-muted-foreground">/</li>
          <li>
            <Link href="/blogs" className="hover:text-primary transition-colors">
              Blog
            </Link>
          </li>
          <li className="text-muted-foreground">/</li>
          <li className="text-foreground">{post.title}</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-12 space-y-6">
        {/* Category and Read Time */}
        <div className="flex items-center space-x-4 text-sm">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary">
            {post.category}
          </span>
          <span className="text-muted-foreground">
            {post.readTime} min read
          </span>
        </div>

        {/* Title */}
        <Typography variant="h1" className="leading-tight">
          {post.title}
        </Typography>

        {/* Excerpt */}
        <Typography variant="body" color="muted" className="leading-relaxed">
          {post.excerpt}
        </Typography>

        {/* Meta Information */}
        <div className="flex items-center justify-between py-6 border-y border-border">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-lg font-medium text-primary">
                {post.author.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div>
              <Typography variant="body" className="font-medium text-foreground">
                {post.author}
              </Typography>
              <Typography variant="small" className="text-muted-foreground">
                Published {formattedDate}
                {updatedDate && updatedDate !== formattedDate && (
                  <span> • Updated {updatedDate}</span>
                )}
              </Typography>
            </div>
          </div>

          {/* Tags */}
          <div className="hidden md:flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-muted text-muted-foreground"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Mobile Tags */}
        <div className="md:hidden flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-muted text-muted-foreground"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      {/* Featured Image */}
      {post.image && (
        <div className="mb-12">
          <div className="aspect-video overflow-hidden rounded-lg">
            <Image
              src={post.image}
              alt={post.title}
              width={800}
              height={450}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }) => (
              <Typography variant="h1" className="mt-8 mb-4">
                {children}
              </Typography>
            ),
            h2: ({ children }) => (
              <Typography variant="h2" className="mt-6 mb-3">
                {children}
              </Typography>
            ),
            h3: ({ children }) => (
              <Typography variant="h3" className="mt-4 mb-2">
                {children}
              </Typography>
            ),
            p: ({ children }) => (
              <Typography variant="body" className="mb-4 leading-relaxed">
                {children}
              </Typography>
            ),
            strong: ({ children }) => (
              <strong className="font-semibold text-foreground">{children}</strong>
            ),
            em: ({ children }) => (
              <em className="italic">{children}</em>
            ),
            code: ({ children, className }) => {
              const isInline = !className;
              return isInline ? (
                <code className="bg-muted px-2 py-1 rounded text-sm text-foreground font-mono">
                  {children}
                </code>
              ) : (
                <code className="text-foreground font-mono text-sm">
                  {children}
                </code>
              );
            },
            pre: ({ children }) => (
              <pre className="bg-muted p-4 rounded-lg overflow-x-auto my-4 border text-sm">
                {children}
              </pre>
            ),
            ul: ({ children }) => (
              <ul className="list-disc list-inside mb-4 space-y-1">{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal list-inside mb-4 space-y-1">{children}</ol>
            ),
            li: ({ children }) => (
              <li className="text-foreground leading-relaxed">{children}</li>
            ),
            blockquote: ({ children }) => (
              <blockquote className="border-l-4 border-primary pl-4 my-4 italic text-muted-foreground">
                {children}
              </blockquote>
            ),
            a: ({ href, children }) => (
              <Link 
                href={href || "#"} 
                className="text-primary hover:text-primary/80 underline transition-colors"
              >
                {children}
              </Link>
            ),
          }}
        >
          {post.content}
        </ReactMarkdown>
      </div>

      {/* Back to Blog */}
      <Card className="p-6">
        <div className="text-center">
          <Typography variant="h3" className="mb-2">
            Thanks for reading!
          </Typography>
          <Typography variant="body" color="muted" className="mb-4">
            Want to read more? Check out my other blog posts.
          </Typography>
          <Link 
            href="/blogs" 
            className="inline-flex items-center px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
          >
            ← Back to Blog
          </Link>
        </div>
      </Card>
    </article>
  );
}
