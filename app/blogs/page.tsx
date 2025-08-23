import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BlogListing } from "@/components/BlogListing";
import { Typography } from "@/components/ui/Typography";
import { Section } from "@/components/ui/Section";

export const metadata = {
  title: "Blog | Muneeb Ahmed - AI Engineer",
  description: "Insights on AI engineering, web development, and technology trends from an AI engineer's perspective.",
};

export default function BlogsPage() {
  return (
    <div>
      <div className="p-5 md:pl-20 md:pr-20">
        <Header />
        
        <Section className="pt-8 pb-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Typography variant="h1" className="mb-4">
                Blog
              </Typography>
              <Typography variant="body" color="muted" className="max-w-2xl mx-auto">
                Insights on AI engineering, web development, and technology trends. 
                Sharing knowledge from building production AI systems and modern web applications.
              </Typography>
            </div>
            
            <BlogListing />
          </div>
        </Section>
      </div>
      <Footer />
    </div>
  );
}
