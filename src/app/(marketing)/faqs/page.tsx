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
  description: "Frequently asked questions about Positive Futures Training.",
};

export default function FaqsPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        tone="mist"
        eyebrow="Help"
        title="Frequently asked questions"
        description="Common questions about courses, subscriptions, certificates, and corporate training."
        ctas={[
          { href: "/contact", label: "Contact support" },
          { href: "/cpd-certificates", label: "CPD guidance", variant: "secondary" },
        ]}
      />

      <Section tone="mist" className="pt-4 sm:pt-6">
        <Accordion className="overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white px-4 shadow-[0_24px_60px_-42px_rgba(26,54,93,0.35)] sm:px-6">
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger className="font-heading text-left text-[var(--eb-navy)]">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent>
                <p className="leading-relaxed text-slate-600">{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>
    </div>
  );
}
