"use client";

import { useState } from "react";
import { ChevronDown, Mail } from "lucide-react";

const topics = [
  {
    question: "How do I open a course?",
    answer:
      "Choose My courses or Course catalogue, then Open course. The lesson opens full screen. Your place is kept, so you can leave and come back to the same module.",
  },
  {
    question: "Why is the next module locked?",
    answer:
      "Modules open in order. Finish the one you are on, then the next one unlocks. Use Mark this module complete if the lesson does not record completion on its own.",
  },
  {
    question: "Is my progress saved?",
    answer:
      "Yes. Each finished module is saved to your account and on this device. You do not need to download the course.",
  },
  {
    question: "When can I get my certificate?",
    answer:
      "The certificate button stays closed until every module is complete. Then choose Issue certificate. You can open it again from Certificates.",
  },
  {
    question: "What does the certificate mean?",
    answer:
      "It is a record that you finished the course. It is not an Ofqual qualification and it does not give a licence to practise. Your employer decides how to use it.",
  },
  {
    question: "Who do I contact?",
    answer:
      "Email hello@evenbettertraining.co.uk and include the course name. We reply on working days.",
  },
];

export function SupportCentre() {
  const [open, setOpen] = useState(0);

  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.2em] text-[#d4a574] uppercase">Help</p>
      <h1 className="mt-2 font-heading text-3xl text-[#f4efe6]">Support</h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#cbbfae]">
        Help for courses, modules, and certificates. Everything here stays in your learner portal.
      </p>

      <div className="mt-8 grid items-start gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="portal-panel overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-[#0f766e] via-[#d4a574] to-[#e4c39a]" />
          <div className="p-6">
            <span className="grid size-11 place-items-center rounded-2xl bg-[#d4a574]/15 text-[#e4c39a]">
              <Mail className="size-5" />
            </span>
            <h2 className="mt-4 font-heading text-xl text-[#f4efe6]">Email the team</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#cbbfae]">
              Tell us the course name and what happened. We reply on working days.
            </p>
            <a
              href="mailto:hello@evenbettertraining.co.uk"
              className="btn-gold mt-5 inline-flex rounded-full px-5 py-2.5 text-sm font-bold"
            >
              hello@evenbettertraining.co.uk
            </a>
          </div>
        </aside>

        <div className="space-y-3">
          {topics.map((topic, index) => {
            const expanded = open === index;
            return (
              <article key={topic.question} className="portal-panel overflow-hidden">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? -1 : index)}
                >
                  <span className="font-semibold text-[#f4efe6]">{topic.question}</span>
                  <ChevronDown
                    className={`size-4 shrink-0 text-[#e4c39a] transition ${expanded ? "rotate-180" : ""}`}
                  />
                </button>
                {expanded ? (
                  <p className="px-5 pb-5 text-sm leading-relaxed text-[#cbbfae]">{topic.answer}</p>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
