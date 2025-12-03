import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Pricing as PricingSection } from "@/components/sections/pricing";
import { FAQ } from "@/components/sections/faq";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="pt-10">
        <div className="container mx-auto px-4 text-center mb-10">
          <h1 className="text-5xl font-bold font-display mb-4">Plans & Pricing</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your needs. Upgrade or downgrade at any time.
          </p>
        </div>
        <PricingSection />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
