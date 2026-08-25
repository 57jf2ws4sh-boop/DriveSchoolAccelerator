"use client";

import * as React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { scrollToId } from "@/lib/scrollToId";

const BENEFITS = [
  "Get discovered by new learners",
  "Reduce booking admin",
  "Showcase your reviews",
  "Sell lesson packages",
  "Manage your availability",
  "Reduce empty slots",
  "Send automated reminders",
  "Take secure payments",
  "Build your reputation",
  "Manage everything from one place",
];

export function BenefitsChecklist() {
  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="field-dark grain relative isolate scroll-mt-24 overflow-hidden px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="relative mx-auto grid w-full max-w-[1180px] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
        <Reveal>
          <div className="mb-5">
            <Eyebrow tone="dark">The short version</Eyebrow>
          </div>
          <h2
            id="benefits-heading"
            className="text-balance text-[30px] leading-[1.08] text-white sm:text-[38px] md:text-[44px]"
          >
            What could Drive School Accelerator do for your business?
          </h2>
          <p className="mt-5 max-w-[52ch] text-[16.5px] text-ink-200">
            Every feature we build has to answer one question: does this save an
            instructor time, or help them earn more?
          </p>
          <Button
            variant="signal"
            size="lg"
            className="mt-8"
            onClick={() => scrollToId("signup")}
          >
            Become a Founding Instructor
            <Icon
              name="arrow-right"
              className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1"
            />
          </Button>
        </Reveal>

        <Reveal delay={100}>
          <ul className="grid gap-2 sm:grid-cols-2">
            {BENEFITS.map((b, i) => (
              <li
                key={b}
                className="flex items-center gap-3 rounded-xl bg-white/[0.05] px-3.5 py-3 hairline-dark transition duration-300 ease-[cubic-bezier(0.22,1.14,0.36,1)] hover:-translate-y-0.5 hover:bg-white/[0.09]"
                style={{ transitionDelay: `${i * 8}ms` }}
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-signal-300 text-ink-900">
                  <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span className="text-[14px] font-medium text-ink-100">
                  {b}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
