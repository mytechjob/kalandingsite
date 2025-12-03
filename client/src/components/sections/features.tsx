import { 
  Upload, 
  Globe, 
  Zap, 
  MessageSquare, 
  Lock, 
  BarChart3,
  Palette,
  Code2
} from "lucide-react";

const features = [
  {
    icon: <Upload className="w-6 h-6 text-primary" />,
    title: "Train on your Data",
    description: "Upload PDF, DOCX, TXT files or paste text directly. We'll parse it and train your agent instantly."
  },
  {
    icon: <Globe className="w-6 h-6 text-primary" />,
    title: "Crawl Websites",
    description: "Simply provide a URL and we'll crawl your documentation, help center, or entire website."
  },
  {
    icon: <Zap className="w-6 h-6 text-primary" />,
    title: "Instant Answers",
    description: "Your agent responds instantly to customer queries, available 24/7 without breaks."
  },
  {
    icon: <MessageSquare className="w-6 h-6 text-primary" />,
    title: "Lead Generation",
    description: "Collect emails and names from users before they start chatting or during the conversation."
  },
  {
    icon: <Palette className="w-6 h-6 text-primary" />,
    title: "Custom Branding",
    description: "Customize the chat interface with your colors, logo, and welcome messages to match your brand."
  },
  {
    icon: <Lock className="w-6 h-6 text-primary" />,
    title: "Secure & Private",
    description: "Your data is hosted on secure servers with encryption. We prioritize data privacy."
  },
  {
    icon: <BarChart3 className="w-6 h-6 text-primary" />,
    title: "Advanced Analytics",
    description: "Gain insights into what your customers are asking and how your agent is performing."
  },
  {
    icon: <Code2 className="w-6 h-6 text-primary" />,
    title: "Easy Integration",
    description: "Embed the chatbot on your site with a simple script tag or use our API."
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Everything you need to build custom AI agents</h2>
          <p className="text-muted-foreground text-lg">
            Powerful features to help you create, train, and deploy intelligent chatbots for your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="p-6 bg-background rounded-xl border hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-md group">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
