import Link from "next/link";
import Image from "next/image";
import { Card } from "./Card";
import { Typography } from "./Typography";
import { type BlogPost } from "@/data/blogs";
import { cn } from "@/lib/utils";

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
}

export function BlogCard({ post, featured = false }: BlogCardProps) {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <Link href={`/blogs/${post.id}`} className="group block">
      <Card className={cn(
        "h-full transition-all duration-300 hover:shadow-lg hover:scale-[1.02] cursor-pointer",
        featured && "md:col-span-1"
      )}>
        {post.image && (
          <div className="aspect-video overflow-hidden rounded-t-lg">
            <Image
              src={post.image}
              alt={post.title}
              width={400}
              height={225}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        )}
        
        <div className={cn("p-6 space-y-4", featured && "space-y-6")}>
          {/* Category and Read Time */}
          <div className="flex items-center justify-between text-sm">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
              {post.category}
            </span>
            <span className="text-muted-foreground">
              {post.readTime} min read
            </span>
          </div>

          {/* Title */}
          <Typography 
            variant={featured ? "h3" : "h4"} 
            className="group-hover:text-primary transition-colors duration-200 line-clamp-2"
          >
            {post.title}
          </Typography>

          {/* Excerpt */}
          <Typography 
            variant="body" 
            color="muted"
            className={cn(
              "line-clamp-3",
              featured && "text-base line-clamp-4"
            )}
          >
            {post.excerpt}
          </Typography>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-muted text-muted-foreground"
              >
                {tag}
              </span>
            ))}
            {post.tags.length > 3 && (
              <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-muted text-muted-foreground">
                +{post.tags.length - 3} more
              </span>
            )}
          </div>

          {/* Author and Date */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-sm font-medium text-primary">
                  {post.author.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <Typography variant="small" className="font-medium">
                  {post.author}
                </Typography>
              </div>
            </div>
            <Typography variant="small" className="text-muted-foreground">
              {formattedDate}
            </Typography>
          </div>
        </div>
      </Card>
    </Link>
  );
}
