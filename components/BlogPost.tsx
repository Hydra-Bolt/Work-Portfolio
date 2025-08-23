import Link from "next/link";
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
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
        <div
          className="blog-content"
          dangerouslySetInnerHTML={{
            __html: post.content.replace(/\n/g, '<br>')
              .replace(/^# (.*$)/gm, '<h1 class="text-3xl font-bold mt-8 mb-4 text-foreground">$1</h1>')
              .replace(/^## (.*$)/gm, '<h2 class="text-2xl font-semibold mt-6 mb-3 text-foreground">$1</h2>')
              .replace(/^### (.*$)/gm, '<h3 class="text-xl font-medium mt-4 mb-2 text-foreground">$1</h3>')
              .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
              .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
              .replace(/```([\s\S]*?)```/g, '<pre class="bg-muted p-4 rounded-lg overflow-x-auto my-4"><code class="text-foreground">$1</code></pre>')
              .replace(/`(.*?)`/g, '<code class="bg-muted px-2 py-1 rounded text-sm text-foreground">$1</code>')
              .replace(/^- (.*$)/gm, '<li class="mb-1 text-foreground">$1</li>')
              .replace(/(?:^|\n)([^#\-\*`<].*?)(?=\n|$)/g, '<p class="mb-4 text-foreground leading-relaxed">$1</p>')
          }}
        />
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
