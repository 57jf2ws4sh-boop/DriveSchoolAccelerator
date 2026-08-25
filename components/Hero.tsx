"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { HeroDashboard } from "@/components/HeroDashboard";
import { scrollToId } from "@/lib/scrollToId";

export function Hero() {
  return (
    <section
      id="top"
      className="field-paper grain relative isolate overflow-hidden px-5 pb-20 pt-[104px] sm:px-8 md:pb-28 md:pt-[136px]"
    >
      {/* Subtle road-line motif */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(10,21,18,.045) 1px, transparent 1px)",
          backgroundSize: "88px 100%",
          maskImage:
            "radial-gradient(70% 60% at 50% 20%, black, transparent 75%)",
        }}
      />

      <div className="mx-auto grid w-full max-w-[1180px] items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.06fr)] lg:gap-12">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 py-1.5 pl-1.5 pr-3.5 text-[12.5px] font-medium text-ink-600 shadow-raise hairline backdrop-blur">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.1em] text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-signal-300" />
                Pre-launch
              </span>
              Founding instructor places open
            </span>
          </Reveal>

          <Reveal delay={70}>
            <h1 className="mt-6 text-balance font-display text-[38px] leading-[1.02] tracking-[-0.035em] text-ink-900 sm:text-[52px] lg:text-[58px]">
              Spend less time managing lessons.{" "}
              <span className="relative whitespace-nowrap text-brand-600">
                More time teaching.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-[10px] w-full text-signal-300"
                >
                  <path
                    d="M2 8.5C58 3.5 142 2.5 298 5.5"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-7 max-w-[540px] text-[17px] text-ink-500 sm:text-[18.5px]">
              Drive School Accelerator helps driving instructors attract new
              learners, manage bookings, automate reminders and fill cancelled
              slots — all from one simple platform.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button size="lg" onClick={() => scrollToId("signup")}>
                Become a Founding Instructor
                <Icon
                  name="arrow-right"
                  className="h-[18px] w-[18px] transition-transform duration-300 ease-[cubic-bezier(0.22,1.14,0.36,1)] group-hover:translate-x-1"
                />
              </Button>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => scrollToId("for-instructors")}
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-600 text-white">
                  <Icon
                    name="play"
                    className="h-2.5 w-2.5 translate-x-[1px]"
                    filled
                  />
                </span>
                Watch Demo
              </Button>
            </div>
          </Reveal>

          <Reveal delay={260}>
            <p className="mt-6 flex max-w-[470px] items-start gap-2.5 text-[13.5px] leading-relaxed text-ink-400">
              <Icon
                name="check"
                className="mt-[3px] h-4 w-4 shrink-0 text-brand-500"
                strokeWidth={2.4}
              />
              Founding instructors get early access and commission-free bookings
              during our launch period.
            </p>
          </Reveal>
        </div>

        <Reveal delay={160} className="lg:pl-4">
          <HeroDashboard />
        </Reveal>
      </div>
    </section>
  );
}
