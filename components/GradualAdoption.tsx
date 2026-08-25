import * as React from "react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Wordmark } from "@/components/ui/Logo";

const POINTS = [
  "Import your existing bookings when you're ready",
  "Add availability gradually — a few slots to start",
  "Keep your existing learners exactly where they are",
  "Start with new learners who find you on the platform",
  "Move more of your workflow over at your own pace",
];

function FlowNode({
  title,
  sub,
  tone,
  children,
}: {
  title: string;
  sub: string;
  tone: "muted" | "brand" | "signal";
  children?: React.ReactNode;
}) {
  const tones = {
    muted: "bg-white text-ink-900 ring-1 ring-inset ring-ink-900/[0.08]",
    brand: "bg-ink-900 text-white",
    signal: "bg-brand-600 text-white",
  } as const;

  return (
    <div
      className={`flex min-w-0 flex-1 flex-col items-center rounded-2xl px-4 py-5 text-center shadow-raise ${tones[tone]}`}
    >
      {children}
      <p className="mt-3 font-display text-[14.5px] font-bold tracking-[-0.02em]">
        {title}
      </p>
      <p
        className={`mt-1 text-[12px] leading-snug ${
          tone === "muted" ? "text-ink-400" : "text-white/70"
        }`}
      >
        {sub}
      </p>
    </div>
  );
}

function Arrow() {
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center text-ink-300 md:rotate-0"
    >
      <Icon
        name="arrow-right"
        className="h-5 w-5 rotate-90 md:rotate-0"
        strokeWidth={1.8}
      />
    </span>
  );
}

export function GradualAdoption() {
  return (
    <Section id="adoption" tone="white" labelledBy="adoption-heading">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            id="adoption-heading"
            eyebrow="No big switch"
            title="You don’t have to change everything overnight."
            lede="Already using WhatsApp, a paper diary or another booking system? That’s fine. Drive School Accelerator is designed to work alongside the tools you already use while you get started."
          />

          <Reveal delay={120}>
            <ul className="mt-8 space-y-3">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100">
                    <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="text-[14.5px] leading-[1.6] text-ink-600">
                    {p}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <div className="rounded-[24px] bg-paper p-5 ring-1 ring-inset ring-ink-900/[0.07] sm:p-7">
            <p className="mb-5 text-center font-display text-[11px] font-bold uppercase tracking-[0.16em] text-ink-400">
              How it fits alongside what you already do
            </p>

            <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
              <FlowNode
                title="Your existing setup"
                sub="WhatsApp, diary, spreadsheet"
                tone="muted"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-paper text-ink-500 ring-1 ring-inset ring-ink-900/[0.06]">
                  <Icon name="phone" className="h-5 w-5" />
                </span>
              </FlowNode>

              <Arrow />

              <FlowNode
                title="Drive School Accelerator"
                sub="Bookings, reminders, payments"
                tone="brand"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-signal-300">
                  <Icon name="spark" className="h-5 w-5" />
                </span>
              </FlowNode>

              <Arrow />

              <FlowNode
                title="More bookings"
                sub="New learners, fewer empty slots"
                tone="signal"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15 text-white">
                  <Icon name="chart" className="h-5 w-5" />
                </span>
              </FlowNode>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-xl bg-white p-4 ring-1 ring-inset ring-ink-900/[0.07]">
              <Wordmark className="hidden sm:flex" markClassName="h-8 w-8" />
              <p className="text-[13px] leading-[1.6] text-ink-500">
                Think of it as an extra source of learners first, and your
                operating system second. You decide how much moves over, and
                when.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
