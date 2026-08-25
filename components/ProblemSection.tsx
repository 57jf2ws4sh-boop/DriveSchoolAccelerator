import * as React from "react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";

type Pain = {
  quote: string;
  title: string;
  body: string;
  icon: IconName;
  span: string;
};

const PAINS: Pain[] = [
  {
    quote: "Is Tuesday at 4 still available?",
    title: "Endless messages about availability",
    body: "The same question, twenty times a week, usually while you're mid-lesson and can't answer.",
    icon: "chat",
    span: "lg:col-span-2",
  },
  {
    quote: "I've had a cancellation…",
    title: "A cancelled lesson can mean lost income",
    body: "By the time you've messaged around to fill it, the slot has already gone by.",
    icon: "refresh",
    span: "lg:col-span-2",
  },
  {
    quote: "Can I pay you later?",
    title: "Chasing payments is unpaid admin",
    body: "Bank transfers, cash, half-remembered promises — and a spreadsheet you have to reconcile.",
    icon: "card",
    span: "lg:col-span-2",
  },
  {
    quote: "What time was that lesson again?",
    title: "Manual reminders create more messages",
    body: "Every reminder you send by hand is another thread to keep track of, and a no-show if you forget.",
    icon: "bell",
    span: "lg:col-span-3",
  },
  {
    quote: "Do you have any availability next week?",
    title: "Slow replies lose new learners",
    body: "If someone has to wait a day for an answer, they've usually messaged three other instructors already.",
    icon: "users",
    span: "lg:col-span-3",
  },
];

function Bubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative inline-block max-w-full rounded-2xl rounded-bl-md bg-white px-4 py-3 text-[14.5px] font-medium leading-snug text-ink-800 shadow-raise ring-1 ring-inset ring-ink-900/[0.06]">
      <span
        aria-hidden="true"
        className="absolute -bottom-[5px] left-3 h-3 w-3 rotate-45 rounded-[3px] bg-white ring-1 ring-inset ring-ink-900/[0.06]"
      />
      <span className="relative">{children}</span>
    </div>
  );
}

export function ProblemSection() {
  return (
    <Section id="problem" tone="paper" labelledBy="problem-heading">
      <SectionHeading
        id="problem-heading"
        eyebrow="The daily reality"
        title={
          <>
            Running a driving business shouldn&rsquo;t mean{" "}
            <span className="text-clay-600">living on WhatsApp.</span>
          </>
        }
        lede="Most independent instructors are running a real business across five apps, a paper diary and a phone that never stops."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {PAINS.map((p, i) => (
          <Reveal key={p.quote} delay={i * 60} className={cx(p.span)}>
            <article className="group h-full rounded-2xl bg-paper-dim/70 p-5 ring-1 ring-inset ring-ink-900/[0.06] transition-transform duration-300 ease-[cubic-bezier(0.22,1.14,0.36,1)] hover:-translate-y-1 hover:bg-white hover:shadow-float sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <Bubble>“{p.quote}”</Bubble>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-clay-100 text-clay-600">
                  <Icon name={p.icon} className="h-[18px] w-[18px]" />
                </span>
              </div>
              <h3 className="mt-6 text-[16px] font-bold leading-snug text-ink-900">
                {p.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-ink-500">
                {p.body}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
