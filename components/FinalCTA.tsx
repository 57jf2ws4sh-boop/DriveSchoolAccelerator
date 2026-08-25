"use client";

import * as React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { scrollToId } from "@/lib/scrollToId";

export function FinalCTA() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="field-dark grain relative isolate overflow-hidden px-5 py-24 sm:px-8 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
      <div className="relative mx-auto w-full max-w-[820px] text-center">
        <Reveal>
          <h2
            id="final-cta-heading"
            className="text-balance text-[34px] leading-[1.05] text-white sm:text-[46px] md:text-[54px]"
          >
            Spend less time chasing bookings.
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <p className="mx-auto mt-6 max-w-[52ch] text-[17px] text-ink-200 sm:text-[18.5px]">
            Join the instructors helping shape the future of driving lesson
            bookings.
          </p>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              variant="signal"
              size="lg"
              onClick={() => scrollToId("signup")}
            >
              Become a Founding Instructor
              <Icon
                name="arrow-right"
                className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1"
              />
            </Button>
            <Button
              variant="onDark"
              size="lg"
              onClick={() => scrollToId("for-instructors")}
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white/15">
                <Icon
                  name="play"
                  filled
                  className="h-2.5 w-2.5 translate-x-[1px]"
                />
              </span>
              Watch the Demo
            </Button>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-8 text-[12.5px] text-ink-400">
            Founding terms will be confirmed before the commercial launch.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
