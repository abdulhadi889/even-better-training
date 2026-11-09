import type { Metadata } from "next";
import { faqs } from "@/data/marketing";
import { Section, SectionHeading } from "@/components/marketing/section";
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
    <Section>
      <SectionHeading
        eyebrow="Help"
        title="Frequently asked questions"
        description="Common questions about courses, subscriptions, certificates, and corporate training."
      />
      <Accordion className="rounded-2xl border border-slate-200 bg-white px-4 shadow-sm">
        {faqs.map((faq) => (
          <AccordionItem key={faq.question} value={faq.question}>
            <AccordionTrigger className="text-[var(--eb-navy)]">{faq.question}</AccordionTrigger>
            <AccordionContent>
              <p className="text-slate-600">{faq.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
