"use client";

import * as React from "react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";

const QUESTIONS = [
  {
    q: "Do I have to stop using my current booking system?",
    a: "No. Drive School Accelerator is designed so adoption can be gradual. Plenty of instructors will start by taking only new learners through the platform while everything else carries on exactly as it is.",
  },
  {
    q: "How much will it cost?",
    a: "The founding programme will initially be commission-free. Commercial pricing will be communicated clearly before launch, and founding instructors will hear about it first.",
  },
  {
    q: "Can I choose my own prices?",
    a: "Yes. You set your hourly rate and build your own lesson packages — first lessons, hour bundles, intensive courses and test preparation.",
  },
  {
    q: "Can learners see my reviews?",
    a: "Yes. Reviews from completed bookings can be displayed on your profile, which is often what convinces a new learner to choose you over someone else.",
  },
  {
    q: "What happens if a learner cancels?",
    a: "The platform will provide clear cancellation and rescheduling rules, and can offer the freed slot to suitable learners nearby so a cancellation doesn’t automatically mean lost income.",
  },
  {
    q: "What if I have an emergency and need to cancel?",
    a: "There will be an emergency cancellation process designed to distinguish genuine emergencies from repeated, avoidable cancellations. Instructors aren’t penalised for real life.",
  },
  {
    q: "Do I need to use the platform for all my existing learners?",
    a: "No. The initial proposition is deliberately additive: more learners and easier bookings first, with the rest of your workflow moving over only when you want it to.",
  },
];

export function FAQ() {
  const [open, setOpen] = React.useState<number | null>(0);

  return (
    <Section id="faq" tone="white" labelledBy="faq-heading">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <SectionHeading
          id="faq-heading"
          eyebrow="FAQs"
          title="Questions instructors ask us."
          lede="If something isn’t covered here, it’s probably worth a conversation — that’s exactly what the founding programme is for."
        />

        <Reveal delay={80}>
          <ul className="divide-y divide-ink-900/[0.08] border-y border-ink-900/[0.08]">
            {QUESTIONS.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.q}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-button-${i}`}
                      className="flex w-full items-start justify-between gap-6 py-5 text-left transition-colors duration-200 hover:text-brand-600"
                    >
                      <span className="font-display text-[16px] font-bold tracking-[-0.02em] text-ink-900 sm:text-[17px]">
                        {item.q}
                      </span>
                      <span
                        className={cx(
                          "mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg transition duration-300 ease-[cubic-bezier(0.22,1.14,0.36,1)]",
                          isOpen
                            ? "rotate-180 bg-brand-600 text-white"
                            : "bg-paper text-ink-500"
                        )}
                      >
                        <Icon name="chevron-down" className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    hidden={!isOpen}
                    className="pb-6 pr-10"
                  >
                    <p className="max-w-[62ch] text-[14.5px] leading-[1.75] text-ink-500">
                      {item.a}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
