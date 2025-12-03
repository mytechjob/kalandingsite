import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Link } from "wouter";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for testing and personal projects",
    features: [
      "1 Chatbot",
      "100 message credits/mo",
      "400K training characters",
      "Embed on unlimited websites",
      "Access to GPT-4o Mini"
    ],
    cta: "Try for Free",
    popular: false
  },
  {
    name: "Hobby",
    price: "$19",
    period: "/month",
    description: "For individuals and small sites",
    features: [
      "5 Chatbots",
      "2,000 message credits/mo",
      "11M training characters",
      "API Access",
      "Remove branding (Add-on)"
    ],
    cta: "Subscribe",
    popular: true
  },
  {
    name: "Standard",
    price: "$99",
    period: "/month",
    description: "For growing businesses and teams",
    features: [
      "10 Chatbots",
      "10,000 message credits/mo",
      "Unlimited training characters",
      "3 Team members",
      "GPT-4, Claude 3.5, Gemini 1.5"
    ],
    cta: "Subscribe",
    popular: false
  },
  {
    name: "Unlimited",
    price: "$399",
    period: "/month",
    description: "For agencies and large volumes",
    features: [
      "40 Chatbots",
      "40,000 message credits/mo",
      "White-label options",
      "Priority Support",
      "Custom Integrations"
    ],
    cta: "Contact Sales",
    popular: false
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Simple, transparent pricing</h2>
          <p className="text-muted-foreground text-lg">
            Start for free, upgrade as you grow. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative p-8 rounded-2xl border flex flex-col ${
                plan.popular 
                  ? "border-primary shadow-lg bg-primary/5" 
                  : "bg-background shadow-sm"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                  Most Popular
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                </div>
                <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm">
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href="/login">
                <Button 
                  className="w-full" 
                  variant={plan.popular ? "default" : "outline"}
                >
                  {plan.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
