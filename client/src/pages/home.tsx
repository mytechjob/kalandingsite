import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { Pricing } from "@/components/sections/pricing";
import { DemoSection } from "@/components/sections/demo";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main>
        <Hero />
        <div className="py-10 border-y bg-muted/20 overflow-hidden">
            <div className="container mx-auto px-4">
                <p className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-6">Trusted by innovative teams</p>
                <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale">
                   <span className="text-xl font-bold font-display">ACME Corp</span>
                   <span className="text-xl font-bold font-display">GlobalTech</span>
                   <span className="text-xl font-bold font-display">Nebula AI</span>
                   <span className="text-xl font-bold font-display">Starlight</span>
                   <span className="text-xl font-bold font-display">Vertex</span>
                </div>
            </div>
        </div>
        <Features />
        <DemoSection />
        <Pricing />
        <section className="py-24 bg-primary text-primary-foreground text-center">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">Ready to build your AI Agent?</h2>
                <p className="text-xl opacity-90 max-w-2xl mx-auto mb-10">Join thousands of businesses using Knowledge Agents to automate their customer support.</p>
                <button className="bg-background text-foreground hover:bg-background/90 font-bold py-3 px-8 rounded-md text-lg transition-colors">
                    Get Started for Free
                </button>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
