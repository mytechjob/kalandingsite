import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const posts = [
  {
    title: "Introducing Knowledge Agents 2.0",
    excerpt: "We've completely rebuilt our engine to support Gemini 2.0 and Claude 3.5 Sonnet, making your agents faster and smarter.",
    date: "Dec 03, 2025",
    category: "Product Update",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "How to train your AI on technical documentation",
    excerpt: "Best practices for preparing your PDFs and Markdown files to ensure your chatbot gives accurate technical answers.",
    date: "Nov 28, 2025",
    category: "Tutorial",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Customer Support Automation Case Study",
    excerpt: "How Acme Corp reduced support ticket volume by 65% using Knowledge Agents on their help center.",
    date: "Nov 15, 2025",
    category: "Case Study",
    image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "The Future of AI Agents in 2026",
    excerpt: "Our predictions for how autonomous agents will evolve to handle complex tasks beyond just answering questions.",
    date: "Nov 01, 2025",
    category: "Insight",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800"
  }
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-5xl font-bold font-display mb-4">Blog & Resources</h1>
            <p className="text-xl text-muted-foreground">
              Latest updates, tutorials, and insights from the Knowledge Agents team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow border-border/50">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{post.category}</Badge>
                    <span className="text-sm text-muted-foreground">{post.date}</span>
                  </div>
                  <CardTitle className="font-display text-2xl hover:text-primary cursor-pointer">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {post.excerpt}
                  </CardDescription>
                </CardContent>
                <CardFooter>
                  <Link href="#">
                    <a className="text-primary font-medium hover:underline">Read more &rarr;</a>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
