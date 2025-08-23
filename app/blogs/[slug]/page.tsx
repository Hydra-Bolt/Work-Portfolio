import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blogs";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BlogPost } from "@/components/BlogPost";
import { Section } from "@/components/ui/Section";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.id,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((post) => post.id === slug);
  
  if (!post) {
    return {
      title: "Blog Post Not Found",
    };
  }

  return {
    title: `${post.title} | Muneeb Ahmed`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((post) => post.id === slug);

  if (!post) {
    notFound();
  }

  return (
    <div>
      <div className="p-5 md:pl-20 md:pr-20">
        <Header />
        
        <Section className="pt-8 pb-16">
          <BlogPost post={post} />
        </Section>
      </div>
      <Footer />
    </div>
  );
}
