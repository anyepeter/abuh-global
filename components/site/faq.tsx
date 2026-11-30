import { MessageCircle } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/section-heading";
import { company, faqs } from "@/lib/site";

export function Faq() {
  return (
    <section id="faq" className="bg-white py-24 sm:py-28">
      <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Questions"
            title="Straight answers before you start"
            intro="Can't find what you need? Message us directly and we will reply within two working days."
          />
          <Button asChild variant="default" className="mt-8">
            <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">
              <MessageCircle /> Ask on WhatsApp
            </a>
          </Button>
        </div>

        <Accordion type="single" collapsible defaultValue="item-0" className="border-t border-navy-100">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
