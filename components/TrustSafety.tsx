import * as React from "react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";

const ITEMS: { title: string; body: string; icon: IconName }[] = [
  {
    title: "Instructor verification",
    body: "Instructors will go through a verification step before their profile goes live.",
    icon: "shield",
  },
  {
    title: "Verified reviews",
    body: "Reviews are tied to completed bookings, so they reflect real lessons.",
    icon: "star",
  },
  {
    title: "Secure payments",
    body: "Card payments handled by an established payments provider — never cash-in-hand chasing.",
    icon: "lock",
  },
  {
    title: "In-app communication",
    body: "Keep lesson conversations in one place instead of your personal phone number.",
    icon: "chat",
  },
  {
    title: "Reporting and support",
    body: "A clear route to report a problem, for learners and instructors alike.",
    icon: "users",
  },
  {
    title: "Clear cancellation policies",
    body: "Both sides know the rules before a lesson is booked, not after.",
    icon: "calendar",
  },
];

export function TrustSafety() {
  return (
    <Section id="trust" tone="white" labelledBy="trust-heading">
      <SectionHeading
        id="trust-heading"
        eyebrow="Safety & trust"
        title="Built around trust."
        lede="We’re building a marketplace where both learners and instructors can feel confident."
      />

      <div className="mt-14 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((it, i) => (
          <Reveal key={it.title} delay={(i % 3) * 70}>
            <div className="group flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-paper text-brand-600 ring-1 ring-inset ring-ink-900/[0.06] transition-transform duration-300 ease-[cubic-bezier(0.22,1.14,0.36,1)] group-hover:-translate-y-0.5">
                <Icon name={it.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-[15.5px] font-bold text-ink-900">
                  {it.title}
                </h3>
                <p className="mt-1.5 max-w-[42ch] text-[13.5px] leading-[1.65] text-ink-500">
                  {it.body}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={200}>
        <p className="mt-12 rounded-xl bg-paper px-5 py-4 text-center text-[12.5px] leading-relaxed text-ink-400 ring-1 ring-inset ring-ink-900/[0.06]">
          Drive School Accelerator is a pre-launch concept. The trust and safety
          features described here are planned product commitments, not
          regulatory or legal claims. Final policies will be published before
          commercial launch.
        </p>
      </Reveal>
    </Section>
  );
}
