"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";

type Values = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  town: string;
  years: string;
  tools: string[];
  interest: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  town: "",
  years: "",
  tools: [],
  interest: "",
};

const YEARS = [
  "Less than 1 year",
  "1–3 years",
  "4–7 years",
  "8–15 years",
  "More than 15 years",
];

const TOOLS = [
  "WhatsApp",
  "Phone calls",
  "Spreadsheet",
  "Paper diary",
  "Booking software",
  "Other",
];

const INTEREST = ["Very interested", "Interested", "Just exploring"];

const STORAGE_KEY = "dsa.founding-instructors";

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.firstName.trim()) e.firstName = "Please enter your first name.";
  if (!v.lastName.trim()) e.lastName = "Please enter your last name.";

  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = "That doesn’t look like a valid email address.";

  if (!v.phone.trim()) e.phone = "Please enter a contact number.";
  else if (v.phone.replace(/[^\d]/g, "").length < 10)
    e.phone = "Please enter a full phone number.";

  if (!v.town.trim()) e.town = "Please tell us where you teach.";
  if (!v.years) e.years = "Please choose how long you’ve been teaching.";
  if (!v.interest) e.interest = "Please let us know how interested you are.";
  return e;
}

function Field({
  label,
  htmlFor,
  error,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-[12.5px] font-semibold text-ink-700"
      >
        {label}
      </label>
      {children}
      <p
        className={cx(
          "mt-1 text-[11.5px] font-medium text-clay-600 transition-opacity",
          error ? "opacity-100" : "sr-only opacity-0"
        )}
        id={`${htmlFor}-error`}
        role={error ? "alert" : undefined}
      >
        {error ?? ""}
      </p>
    </div>
  );
}

const inputCx =
  "h-11 w-full rounded-xl bg-paper px-3.5 text-[14px] font-medium text-ink-900 placeholder:text-ink-300 " +
  "ring-1 ring-inset ring-ink-900/[0.08] transition duration-200 focus:bg-white focus:ring-2 focus:ring-brand-500";

export function SignupForm() {
  const [values, setValues] = React.useState<Values>(EMPTY);
  const [errors, setErrors] = React.useState<Errors>({});
  const [submitted, setSubmitted] = React.useState(false);
  const [pending, setPending] = React.useState(false);
  const successRef = React.useRef<HTMLDivElement>(null);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length) {
      const firstKey = Object.keys(found)[0];
      document.getElementById(firstKey)?.focus();
      return;
    }

    setPending(true);
    // Prototype only: the "submission" is stored locally, never sent anywhere.
    window.setTimeout(() => {
      try {
        const prev = JSON.parse(
          window.localStorage.getItem(STORAGE_KEY) ?? "[]"
        );
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify([...prev, { ...values, savedAt: new Date().toISOString() }])
        );
      } catch {
        /* storage unavailable — the prototype still shows the success state */
      }
      setPending(false);
      setSubmitted(true);
      window.setTimeout(() => successRef.current?.focus(), 60);
    }, 650);
  };

  if (submitted) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="animate-pop-in rounded-[24px] bg-white p-8 text-center shadow-float ring-1 ring-ink-900/[0.07] sm:p-10"
      >
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-600 text-white shadow-[inset_0_1px_0_rgba(255,255,255,.25)]">
          <Icon name="check" className="h-7 w-7" strokeWidth={2.6} />
        </span>
        <h3 className="mt-5 font-display text-[24px] font-extrabold tracking-[-0.03em] text-ink-900">
          You’re on the list 🎉
        </h3>
        <p className="mx-auto mt-3 max-w-[44ch] text-[14.5px] leading-[1.7] text-ink-500">
          Thanks for joining the Drive School Accelerator founding instructor
          programme, {values.firstName}. We’ll be in touch with early access
          information.
        </p>

        <dl className="mx-auto mt-6 grid max-w-[420px] gap-1.5 text-left">
          {[
            ["Name", `${values.firstName} ${values.lastName}`],
            ["Email", values.email],
            ["Where you teach", values.town],
            ["Experience", values.years],
            [
              "Currently using",
              values.tools.length ? values.tools.join(", ") : "Not specified",
            ],
            ["Interest", values.interest],
          ].map(([k, v]) => (
            <div
              key={k}
              className="flex items-start justify-between gap-4 rounded-lg bg-paper px-3.5 py-2.5"
            >
              <dt className="text-[12px] font-semibold text-ink-400">{k}</dt>
              <dd className="text-right text-[12.5px] font-medium text-ink-800">
                {v}
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-5 text-[11.5px] text-ink-300">
          Prototype only — this entry is stored in your browser and never sent
          anywhere.
        </p>

        <Button
          variant="secondary"
          className="mt-5"
          onClick={() => {
            setValues(EMPTY);
            setSubmitted(false);
          }}
        >
          <Icon name="refresh" className="h-4 w-4" />
          Reset the demo form
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="rounded-[24px] bg-white p-5 shadow-float ring-1 ring-ink-900/[0.07] sm:p-7"
    >
      <h3 className="font-display text-[19px] font-extrabold tracking-[-0.025em] text-ink-900">
        Join the founding instructor list
      </h3>
      <p className="mt-1.5 text-[13.5px] text-ink-400">
        Takes about a minute. No commitment — we’ll simply keep you in the loop.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label="First name" htmlFor="firstName" error={errors.firstName}>
          <input
            id="firstName"
            name="firstName"
            autoComplete="given-name"
            placeholder="Alex"
            value={values.firstName}
            onChange={(e) => set("firstName", e.target.value)}
            aria-invalid={!!errors.firstName}
            aria-describedby={errors.firstName ? "firstName-error" : undefined}
            className={cx(inputCx, errors.firstName && "ring-2 ring-clay-500")}
          />
        </Field>

        <Field label="Last name" htmlFor="lastName" error={errors.lastName}>
          <input
            id="lastName"
            name="lastName"
            autoComplete="family-name"
            placeholder="Morgan"
            value={values.lastName}
            onChange={(e) => set("lastName", e.target.value)}
            aria-invalid={!!errors.lastName}
            aria-describedby={errors.lastName ? "lastName-error" : undefined}
            className={cx(inputCx, errors.lastName && "ring-2 ring-clay-500")}
          />
        </Field>

        <Field label="Email" htmlFor="email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="alex@example.com"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cx(inputCx, errors.email && "ring-2 ring-clay-500")}
          />
        </Field>

        <Field label="Phone" htmlFor="phone" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="07700 900123"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={cx(inputCx, errors.phone && "ring-2 ring-clay-500")}
          />
        </Field>

        <Field
          label="Town or city where you teach"
          htmlFor="town"
          error={errors.town}
          className="sm:col-span-2"
        >
          <input
            id="town"
            name="town"
            autoComplete="address-level2"
            placeholder="Manchester"
            value={values.town}
            onChange={(e) => set("town", e.target.value)}
            aria-invalid={!!errors.town}
            aria-describedby={errors.town ? "town-error" : undefined}
            className={cx(inputCx, errors.town && "ring-2 ring-clay-500")}
          />
        </Field>

        <Field
          label="How many years have you been teaching?"
          htmlFor="years"
          error={errors.years}
          className="sm:col-span-2"
        >
          <select
            id="years"
            name="years"
            value={values.years}
            onChange={(e) => set("years", e.target.value)}
            aria-invalid={!!errors.years}
            aria-describedby={errors.years ? "years-error" : undefined}
            className={cx(
              inputCx,
              !values.years && "text-ink-300",
              errors.years && "ring-2 ring-clay-500"
            )}
          >
            <option value="">Select an option</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset className="mt-5">
        <legend className="mb-2 text-[12.5px] font-semibold text-ink-700">
          What do you currently use to manage bookings?{" "}
          <span className="font-normal text-ink-300">(optional)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {TOOLS.map((t) => {
            const on = values.tools.includes(t);
            return (
              <label
                key={t}
                className={cx(
                  "cursor-pointer select-none rounded-xl px-3.5 py-2 text-[13px] font-semibold transition duration-200",
                  on
                    ? "bg-ink-900 text-white"
                    : "bg-paper text-ink-600 ring-1 ring-inset ring-ink-900/[0.08] hover:bg-paper-dim"
                )}
              >
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={on}
                  onChange={() =>
                    set(
                      "tools",
                      on
                        ? values.tools.filter((x) => x !== t)
                        : [...values.tools, t]
                    )
                  }
                />
                <span className="peer-focus-visible:underline">{t}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className="mb-2 text-[12.5px] font-semibold text-ink-700">
          How interested are you?
        </legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {INTEREST.map((opt, idx) => {
            const on = values.interest === opt;
            return (
              <label
                key={opt}
                className={cx(
                  "flex cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-3 text-[13px] font-semibold transition duration-200",
                  on
                    ? "bg-brand-600 text-white"
                    : "bg-paper text-ink-600 ring-1 ring-inset ring-ink-900/[0.08] hover:bg-paper-dim"
                )}
              >
                <input
                  type="radio"
                  name="interest"
                  id={idx === 0 ? "interest" : undefined}
                  className="peer sr-only"
                  checked={on}
                  onChange={() => set("interest", opt)}
                />
                <span
                  aria-hidden="true"
                  className={cx(
                    "grid h-4 w-4 shrink-0 place-items-center rounded-full border-2",
                    on ? "border-white" : "border-ink-300"
                  )}
                >
                  {on ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  ) : null}
                </span>
                {opt}
              </label>
            );
          })}
        </div>
        <p
          id="interest-error"
          role={errors.interest ? "alert" : undefined}
          className={cx(
            "mt-1.5 text-[11.5px] font-medium text-clay-600",
            errors.interest ? "opacity-100" : "sr-only"
          )}
        >
          {errors.interest ?? ""}
        </p>
      </fieldset>

      <Button
        type="submit"
        size="lg"
        className="mt-6 w-full"
        disabled={pending}
      >
        {pending ? "Adding you to the list…" : "Join the Founding Instructor List"}
        {!pending ? (
          <Icon
            name="arrow-right"
            className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1"
          />
        ) : null}
      </Button>

      <p className="mt-3 text-center text-[11.5px] leading-relaxed text-ink-300">
        Prototype form — submissions are stored in your browser only and are not
        sent to a server. Founding terms will be confirmed before the commercial
        launch.
      </p>
    </form>
  );
}
