import type { Metadata } from "next";
import { faqs } from "@/data/marketing";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Frequently asked questions about Even Better Training.",
};

export default function FaqsPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        scene="subtle"
        eyebrow="Help"
        title="Frequently asked questions"
        description="Common questions about courses, subscriptions, certificates, and corporate training."
        ctas={[
          { href: "/contact", label: "Contact support" },
          { href: "/certificate-guidance", label: "Certificate guidance", variant: "secondary" },
        ]}
      />

      <Section tone="mist" className="pt-4 sm:pt-6">
        <Accordion
          data-animate="fade-up"
          className="glass-panel overflow-hidden rounded-[1.75rem] px-4 sm:px-6"
        >
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question} className="border-white/10">
              <AccordionTrigger className="font-heading text-left text-white">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent>
                <p className="leading-relaxed text-slate-400">{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>
    </div>
  );
}
