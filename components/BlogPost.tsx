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

/**
 * BlogPost Component - Renders a fully-featured blog post with optimized markdown rendering
 * Features:
 * - Responsive images with hover animations
 * - Improved typography and readability
 * - Better spacing and visual hierarchy
 * - Accessible and semantic HTML structure
 */
export function BlogPost({ post }: BlogPostProps) {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const updatedDate = post.updatedAt
    ? new Date(post.updatedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <article className="w-full px-4 md:px-0">
      {/* Main content container - centered with max-width */}
      <div className="max-w-3xl mx-auto">
        {/* Breadcrumb Navigation */}
        <nav className="mb-8 md:mb-12">
          <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
            <li>
              <Link
                href="/"
                className="hover:text-primary transition-colors duration-200"
              >
                Home
              </Link>
            </li>
            <li className="text-muted-foreground">/</li>
            <li>
              <Link
                href="/blogs"
                className="hover:text-primary transition-colors duration-200"
              >
                Blog
              </Link>
            </li>
            <li className="text-muted-foreground">/</li>
            <li className="text-foreground font-medium truncate">
              {post.title}
            </li>
          </ol>
        </nav>

        {/* Header Section */}
        <header className="mb-12 md:mb-16 space-y-6">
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
          <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight text-foreground">
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            {post.excerpt}
          </p>

          {/* Meta Information & Tags */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-6 gap-6 border-t border-b border-border">
            {/* Author Information */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <span className="text-lg font-bold text-primary">
                  {post.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-foreground truncate">
                  {post.author}
                </p>
                <p className="text-sm text-muted-foreground">
                  Published {formattedDate}
                  {updatedDate && updatedDate !== formattedDate && (
                    <span> • Updated {updatedDate}</span>
                  )}
                </p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors duration-200"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </header>

        {/* Featured Image */}
        {post.image && (
          <div className="mb-12 md:mb-16">
            <div className="blog-featured-image rounded-xl overflow-hidden shadow-lg">
              <Image
                src={post.image}
                alt={post.title}
                width={800}
                height={450}
                priority
                className="w-full h-auto object-cover hover-scale-image"
              />
            </div>
          </div>
        )}

        {/* Main Blog Content */}
        <div className="prose-container mb-12 md:mb-16">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              // Headings with improved spacing and typography
              h1: ({ children }) => (
                <h2 className="text-3xl md:text-4xl font-bold leading-snug tracking-tight text-foreground mt-8 md:mt-10 mb-4 md:mb-6">
                  {children}
                </h2>
              ),
              h2: ({ children }) => (
                <h3 className="text-2xl md:text-3xl font-bold leading-snug tracking-tight text-foreground mt-8 md:mt-9 mb-4 md:mb-5">
                  {children}
                </h3>
              ),
              h3: ({ children }) => (
                <h4 className="text-xl md:text-2xl font-semibold leading-snug tracking-tight text-foreground mt-6 md:mt-8 mb-3 md:mb-4">
                  {children}
                </h4>
              ),
              h4: ({ children }) => (
                <h5 className="text-lg md:text-xl font-semibold text-foreground mt-5 md:mt-6 mb-3">
                  {children}
                </h5>
              ),
              h5: ({ children }) => (
                <h6 className="text-base md:text-lg font-semibold text-foreground mt-4 mb-2">
                  {children}
                </h6>
              ),
              h6: ({ children }) => (
                <h6 className="text-sm md:text-base font-semibold text-foreground mt-4 mb-2 uppercase tracking-wide">
                  {children}
                </h6>
              ),

              // Paragraphs with improved readability
              p: ({ children }) => (
                <p className="text-base md:text-lg text-foreground leading-relaxed md:leading-relaxed mb-5 md:mb-6">
                  {children}
                </p>
              ),

              // Emphasis and strong text
              strong: ({ children }) => (
                <strong className="font-bold text-foreground">
                  {children}
                </strong>
              ),
              em: ({ children }) => (
                <em className="italic text-foreground">{children}</em>
              ),

              // Inline and block code
              code: ({ children, className}) => {
                const isCodeBlock = className?.includes("language-");

                if (isCodeBlock) {
                  return (
                    <code className="text-foreground font-mono text-sm leading-relaxed">
                      {children}
                    </code>
                  );
                }

                return (
                  <code className="inline-code bg-muted px-2.5 py-1.5 rounded-md text-sm font-mono text-foreground border border-border/50 hover:bg-primary/5 transition-colors duration-200">
                    {children}
                  </code>
                );
              },

              // Code blocks with syntax highlighting support
              pre: ({ children }) => (
                <div className="blog-code-block">
                  <pre className="bg-muted/60 backdrop-blur-sm border border-border/50 rounded-lg p-4 md:p-5 overflow-x-auto my-5 md:my-7 shadow-sm hover:shadow-md transition-shadow duration-300">
                    {children}
                  </pre>
                </div>
              ),

              // Lists with improved spacing
              ul: ({ children }) => (
                <ul className="list-disc list-outside mb-5 md:mb-6 space-y-2 md:space-y-3 pl-5 md:pl-6">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal list-outside mb-5 md:mb-6 space-y-2 md:space-y-3 pl-5 md:pl-6">
                  {children}
                </ol>
              ),
              li: ({ children }) => (
                <li className="text-base md:text-lg text-foreground leading-relaxed marker:text-primary marker:font-semibold">
                  {children}
                </li>
              ),

              // Blockquotes with elegant styling
              blockquote: ({ children }) => (
                <blockquote className="blog-blockquote border-l-4 border-primary bg-primary/5 px-5 md:px-6 py-4 md:py-5 my-5 md:my-7 rounded-r-lg italic text-foreground/90 leading-relaxed">
                  {children}
                </blockquote>
              ),

              // Links with improved styling
              a: ({ href, children }) => (
                <Link
                  href={href || "#"}
                  className="text-primary font-medium underline underline-offset-3 hover:text-primary/80 transition-colors duration-200 break-words"
                >
                  {children}
                </Link>
              ),

              // Images with responsive sizing and hover effects
              img: ({ src, alt }) => {
                if (!src || !alt) return null;
                return (
                  <figure className="mb-12 md:mb-16">
                    <div className="blog-featured-image rounded-xl overflow-hidden shadow-lg">
                      <Image
                        src={src}
                        alt={alt}
                        width={800}
                        height={450}
                        className="w-full h-auto object-cover hover-scale-image"
                      />
                    </div>
                  </figure>
                );
              },

              // Tables with responsive wrapper
              table: ({ children }) => (
                <div className="blog-table-wrapper overflow-x-auto my-5 md:my-7 rounded-lg border border-border/50">
                  <table className="w-full text-sm md:text-base">
                    {children}
                  </table>
                </div>
              ),
              thead: ({ children }) => (
                <thead className="bg-muted/40 border-b border-border">
                  {children}
                </thead>
              ),
              tbody: ({ children }) => (
                <tbody className="divide-y divide-border">{children}</tbody>
              ),
              tr: ({ children }) => (
                <tr className="hover:bg-muted/20 transition-colors duration-200">
                  {children}
                </tr>
              ),
              td: ({ children }) => (
                <td className="px-3 md:px-4 py-2 md:py-3 text-foreground">
                  {children}
                </td>
              ),
              th: ({ children }) => (
                <th className="px-3 md:px-4 py-2 md:py-3 text-left font-semibold text-foreground">
                  {children}
                </th>
              ),

              // Horizontal rule
              hr: () => <hr className="my-8 md:my-10 border-border/50" />,
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        {/* Call-to-Action Section */}
        <Card className="p-6 md:p-8 bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20">
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3 md:mb-4">
              Thanks for reading!
            </h3>
            <p className="text-base md:text-lg text-muted-foreground mb-6 md:mb-8">
              Want to read more? Check out my other blog posts.
            </p>
            <Link
              href="/blogs"
              className="inline-flex items-center px-6 md:px-8 py-3 md:py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 active:scale-95 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              ← Back to Blog
            </Link>
          </div>
        </Card>
      </div>
    </article>
  );
}
