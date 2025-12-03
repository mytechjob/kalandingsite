import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl font-bold font-display text-center mb-12">Frequently Asked Questions</h2>
        
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>How do message credits work?</AccordionTrigger>
            <AccordionContent>
              One message credit is used for each AI response. If you have a conversation with 5 interactions (user asks, bot answers), that counts as 5 message credits.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-2">
            <AccordionTrigger>Can I upload multiple files?</AccordionTrigger>
            <AccordionContent>
              Yes! You can upload multiple PDF, DOC, TXT files to a single chatbot. The total character limit depends on your plan.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-3">
            <AccordionTrigger>What happens if I run out of credits?</AccordionTrigger>
            <AccordionContent>
              Your chatbot will stop responding until your credits reset next month, or you can purchase a top-up or upgrade your plan.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-4">
            <AccordionTrigger>Can I use my own OpenAI API key?</AccordionTrigger>
            <AccordionContent>
              Yes, on the Standard and Unlimited plans, you can bring your own API key to have unlimited message credits (you pay OpenAI directly).
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-5">
            <AccordionTrigger>Is my data secure?</AccordionTrigger>
            <AccordionContent>
              Absolutely. We use enterprise-grade encryption for all data storage and transmission. We do not use your data to train our own models.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
