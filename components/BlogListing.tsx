"use client";

import { useState } from "react";
import { blogPosts, blogCategories, type BlogCategory } from "@/data/blogs";
import { BlogCard } from "@/components/ui/BlogCard";
import { Typography } from "@/components/ui/Typography";
import { Button } from "@/components/ui/button";

export function BlogListing() {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory || post.tags.includes(selectedCategory);
    const matchesSearch = searchQuery === "" || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const featuredPosts = filteredPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <div className="space-y-8">
      {/* Search and Filter */}
      <div className="space-y-6">
        {/* Search Bar */}
        <div className="relative max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search blogs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
          />
          <svg
            className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2">
          {blogCategories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="transition-all duration-200"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && selectedCategory === "All" && searchQuery === "" && (
        <div className="space-y-6">
          <Typography variant="h2" className="text-center">
            Featured Posts
          </Typography>
          <div className="grid gap-8 md:grid-cols-2">
            {featuredPosts.map((post) => (
              <BlogCard key={post.id} post={post} featured />
            ))}
          </div>
        </div>
      )}

      {/* Regular Posts */}
      <div className="space-y-6">
        {(featuredPosts.length > 0 && selectedCategory === "All" && searchQuery === "") && (
          <Typography variant="h2" className="text-center">
            Recent Posts
          </Typography>
        )}
        
        {filteredPosts.length === 0 ? (
          <div className="text-center py-12">
            <Typography variant="body" color="muted">
              No blog posts found matching your criteria.
            </Typography>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {(selectedCategory === "All" && searchQuery === "" ? regularPosts : filteredPosts).map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
