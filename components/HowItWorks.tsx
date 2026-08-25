import * as React from "react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";

const STEPS: { n: string; title: string; body: string; icon: IconName }[] = [
  {
    n: "01",
    title: "Create your profile",
    body: "Add your details, vehicle, availability, pricing and lesson packages. Most instructors are set up in under fifteen minutes.",
    icon: "wheel",
  },
  {
    n: "02",
    title: "Start receiving bookings",
    body: "Learners in your area discover you, see when you're free and book the lessons that suit both of you.",
    icon: "calendar",
  },
  {
    n: "03",
    title: "Teach. Get paid. Grow.",
    body: "Reminders, payments and rescheduling happen in the background, so you spend your time in the car instead of on your phone.",
    icon: "chart",
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" tone="paper" labelledBy="how-heading">
      <SectionHeading
        id="how-heading"
        eyebrow="How it works"
        title="Getting started takes minutes."
        lede="No installation, no migration project, no training day. Set up your profile and see what comes in."
      />

      <ol className="relative mt-14 grid gap-4 lg:grid-cols-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 top-[68px] hidden h-px bg-[linear-gradient(to_right,transparent,rgba(10,21,18,.12)_12%,rgba(10,21,18,.12)_88%,transparent)] lg:block"
        />
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 90} as="li" className="relative">
            <div className="h-full rounded-2xl bg-white p-6 shadow-raise ring-1 ring-inset ring-ink-900/[0.07] transition-transform duration-300 ease-[cubic-bezier(0.22,1.14,0.36,1)] hover:-translate-y-1 hover:shadow-float">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white shadow-[inset_0_1px_0_rgba(255,255,255,.2)]">
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <span className="font-display text-[13px] font-extrabold tabular-nums tracking-[0.08em] text-ink-200">
                  {s.n}
                </span>
              </div>
              <h3 className="mt-5 text-[18px] font-bold tracking-[-0.02em] text-ink-900">
                {s.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.65] text-ink-500">
                {s.body}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
