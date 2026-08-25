import * as React from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

const PILLARS: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "chat",
    title: "Less admin",
    body: "Availability, reminders and confirmations handled in one place.",
  },
  {
    icon: "users",
    title: "More bookings",
    body: "A profile learners can find, compare and book from directly.",
  },
  {
    icon: "calendar",
    title: "Easier scheduling",
    body: "One diary that both you and your learners are looking at.",
  },
  {
    icon: "star",
    title: "Happier learners",
    body: "Clear pricing, automatic reminders and reviews that build trust.",
  },
];

export function TrustBar() {
  return (
    <section className="relative border-y border-ink-900/[0.07] bg-white px-5 py-14 sm:px-8 md:py-16">
      <div className="mx-auto w-full max-w-[1180px]">
        <Reveal>
          <p className="text-center font-display text-[15px] font-semibold tracking-[-0.01em] text-ink-500">
            Built around the way modern driving instructors actually work.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 70}>
              <div className="group flex gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1.14,0.36,1)] group-hover:-translate-y-0.5">
                  <Icon name={p.icon} className="h-[19px] w-[19px]" />
                </span>
                <div>
                  <h3 className="text-[15.5px] font-bold text-ink-900">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-400">
                    {p.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={220}>
          <p className="mt-10 text-center text-[12px] text-ink-300">
            Drive School Accelerator is pre-launch. Every figure, profile and
            booking shown on this page is illustrative demo data.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
