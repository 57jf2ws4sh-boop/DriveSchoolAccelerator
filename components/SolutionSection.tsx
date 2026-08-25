import * as React from "react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";

type Feature = {
  icon: IconName;
  title: string;
  body: string;
  span?: string;
  visual?: React.ReactNode;
};

const BookingVisual = () => (
  <div className="mt-6 rounded-xl bg-paper p-3 ring-1 ring-inset ring-ink-900/[0.06]">
    <div className="mb-2 flex items-center justify-between">
      <span className="font-display text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-400">
        Wednesday
      </span>
      <span className="text-[10.5px] font-medium text-brand-600">3 free</span>
    </div>
    <div className="grid grid-cols-4 gap-1.5">
      {[
        { t: "08:30", free: true },
        { t: "10:00", free: false },
        { t: "11:30", free: true },
        { t: "13:00", free: false },
        { t: "14:30", free: true },
        { t: "16:00", free: false },
        { t: "17:30", free: false },
        { t: "19:00", free: false },
      ].map((s) => (
        <span
          key={s.t}
          className={cx(
            "rounded-lg py-1.5 text-center text-[11px] font-semibold tabular-nums",
            s.free
              ? "bg-brand-600 text-white"
              : "bg-white text-ink-300 ring-1 ring-inset ring-ink-900/[0.06]"
          )}
        >
          {s.t}
        </span>
      ))}
    </div>
  </div>
);

const PackagesVisual = () => (
  <div className="mt-6 space-y-1.5">
    {[
      ["First Lesson", "£35"],
      ["10-Hour Package", "£330"],
      ["Intensive Course", "£850"],
      ["Test Preparation", "£75"],
    ].map(([n, p]) => (
      <div
        key={n}
        className="flex items-center justify-between rounded-lg bg-paper px-3 py-2 ring-1 ring-inset ring-ink-900/[0.06]"
      >
        <span className="text-[12.5px] font-semibold text-ink-700">{n}</span>
        <span className="font-display text-[12.5px] font-bold tabular-nums text-ink-900">
          {p}
        </span>
      </div>
    ))}
  </div>
);

const FEATURES: Feature[] = [
  {
    icon: "calendar",
    title: "Online bookings",
    body: "Let learners see your real availability and request or book lessons without a single back-and-forth message.",
    span: "lg:col-span-2",
    visual: <BookingVisual />,
  },
  {
    icon: "wheel",
    title: "Your own instructor profile",
    body: "Showcase your experience, vehicle, qualifications, teaching style, reviews and pricing in one place learners can share.",
  },
  {
    icon: "package",
    title: "Lesson packages",
    body: "Sell first lessons, 10-hour packages, intensive courses and test preparation — priced by you.",
    visual: <PackagesVisual />,
  },
  {
    icon: "bell",
    title: "Automatic reminders",
    body: "Booking confirmations and lesson reminders go out on their own, so fewer learners forget and fewer lessons are lost.",
  },
  {
    icon: "card",
    title: "Payments",
    body: "Make it easier for learners to pay securely for lessons and packages, instead of chasing transfers after the fact.",
  },
  {
    icon: "refresh",
    title: "Fill cancelled slots",
    body: "Turn a last-minute cancellation into an opportunity by making the freed slot visible to suitable learners nearby.",
    span: "lg:col-span-2",
  },
];

export function SolutionSection() {
  return (
    <Section id="features" tone="white" labelledBy="features-heading">
      <SectionHeading
        id="features-heading"
        eyebrow="The platform"
        title="One place to run your driving business."
        lede="Everything an independent instructor juggles across messages, diaries and spreadsheets — brought into a single, simple system."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 70} className={cx(f.span)}>
            <article
              className={cx(
                "group flex h-full flex-col rounded-2xl bg-paper/70 p-6 ring-1 ring-inset ring-ink-900/[0.07]",
                "transition duration-300 ease-[cubic-bezier(0.22,1.14,0.36,1)] hover:-translate-y-1 hover:bg-white hover:shadow-float"
              )}
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink-900 text-signal-300 shadow-[inset_0_1px_0_rgba(255,255,255,.16)] transition-transform duration-300 ease-[cubic-bezier(0.22,1.14,0.36,1)] group-hover:-translate-y-0.5">
                <Icon name={f.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-[17.5px] font-bold tracking-[-0.02em] text-ink-900">
                {f.title}
              </h3>
              <p className="mt-2.5 max-w-[46ch] text-[14.5px] leading-[1.65] text-ink-500">
                {f.body}
              </p>
              {f.visual}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
