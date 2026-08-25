import * as React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SignupForm } from "@/components/SignupForm";

const BENEFITS: { title: string; body: string; icon: IconName }[] = [
  {
    title: "Early access",
    body: "Use the platform before public launch and get set up first in your area.",
    icon: "spark",
  },
  {
    title: "Commission-free introductory period",
    body: "No commission on bookings during the founding launch period.",
    icon: "card",
  },
  {
    title: "Priority access to new features",
    body: "New tools reach founding instructors first.",
    icon: "package",
  },
  {
    title: "A direct line to the product team",
    body: "Tell us what’s broken about your week and we’ll build around it.",
    icon: "chat",
  },
  {
    title: "Founding instructor recognition",
    body: "Your profile is marked as a founding instructor on the platform.",
    icon: "shield",
  },
  {
    title: "Influence the roadmap",
    body: "Help decide what we build next, before it’s built.",
    icon: "chart",
  },
];

export function FoundingProgramme() {
  return (
    <section
      id="signup"
      aria-labelledby="founding-heading"
      className="field-paper grain relative isolate scroll-mt-24 overflow-hidden px-5 py-20 sm:px-8 md:py-28 lg:py-32"
    >
      <div className="relative mx-auto grid w-full max-w-[1180px] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-16">
        <div>
          <Reveal>
            <div className="mb-5">
              <Eyebrow>Founding programme</Eyebrow>
            </div>
            <h2
              id="founding-heading"
              className="text-balance text-[30px] leading-[1.08] text-ink-900 sm:text-[38px] md:text-[44px]"
            >
              Become one of our founding instructors.
            </h2>
            <p className="mt-5 max-w-[54ch] text-[16.5px] text-ink-500">
              We’re building Drive School Accelerator alongside driving
              instructors — not just for them. Join our founding group and help
              shape the platform before launch.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-3 sm:grid-cols-2">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={i * 60}>
                <div className="group h-full rounded-2xl bg-white/80 p-4 ring-1 ring-inset ring-ink-900/[0.07] backdrop-blur-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1.14,0.36,1)] hover:-translate-y-1 hover:shadow-float">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100">
                    <Icon name={b.icon} className="h-[18px] w-[18px]" />
                  </span>
                  <h3 className="mt-3 text-[14.5px] font-bold leading-snug text-ink-900">
                    {b.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.6] text-ink-500">
                    {b.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <p className="mt-6 flex items-start gap-2.5 rounded-xl bg-ink-900 px-4 py-3.5 text-[13px] leading-relaxed text-ink-200">
              <Icon
                name="shield"
                className="mt-0.5 h-4 w-4 shrink-0 text-signal-300"
              />
              We’re not promising permanent commission-free access. Founding
              terms will be confirmed before the commercial launch.
            </p>
          </Reveal>
        </div>

        <Reveal delay={80} className="lg:sticky lg:top-24 lg:self-start">
          <SignupForm />
        </Reveal>
      </div>
    </section>
  );
}
