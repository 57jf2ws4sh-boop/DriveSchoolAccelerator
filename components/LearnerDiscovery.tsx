"use client";

import * as React from "react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Stars } from "@/components/dashboard/panels";
import { InstructorProfileModal } from "@/components/InstructorProfileModal";
import { INSTRUCTORS, TOWNS, type Instructor } from "@/lib/mockData";
import { cx } from "@/lib/cx";

type Gearbox = "Any" | "Manual" | "Automatic";
type Sort = "rating" | "price";

export function LearnerDiscovery() {
  const [town, setTown] = React.useState("All areas");
  const [maxPrice, setMaxPrice] = React.useState(45);
  const [gearbox, setGearbox] = React.useState<Gearbox>("Any");
  const [thisWeek, setThisWeek] = React.useState(false);
  const [minRating, setMinRating] = React.useState(0);
  const [sort, setSort] = React.useState<Sort>("rating");
  const [selected, setSelected] = React.useState<Instructor | null>(null);

  const results = React.useMemo(() => {
    const list = INSTRUCTORS.filter((i) => {
      if (town !== "All areas" && i.location !== town) return false;
      if (i.price > maxPrice) return false;
      if (gearbox !== "Any" && !i.transmissions.includes(gearbox)) return false;
      if (thisWeek && !i.availableThisWeek) return false;
      if (i.rating < minRating) return false;
      return true;
    });
    return list.sort((a, b) =>
      sort === "price" ? a.price - b.price : b.rating - a.rating
    );
  }, [town, maxPrice, gearbox, thisWeek, minRating, sort]);

  const reset = () => {
    setTown("All areas");
    setMaxPrice(45);
    setGearbox("Any");
    setThisWeek(false);
    setMinRating(0);
    setSort("rating");
  };

  return (
    <Section id="for-learners" tone="white" labelledBy="learners-heading">
      <SectionHeading
        id="learners-heading"
        eyebrow="Learner experience"
        title="Give learners a better way to find you."
        lede="Instead of a Facebook post and a phone number, learners see your profile, your prices, your reviews and your real availability — and book from it."
      />

      <div className="mt-12 overflow-hidden rounded-[20px] bg-paper shadow-float ring-1 ring-ink-900/[0.08] sm:rounded-[24px]">
        {/* Search chrome */}
        <div className="flex flex-wrap items-center gap-2.5 border-b border-ink-900/[0.07] bg-white px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-paper px-3 py-2.5 ring-1 ring-inset ring-ink-900/[0.07]">
            <Icon name="search" className="h-4 w-4 shrink-0 text-ink-400" />
            <span className="truncate text-[13.5px] font-medium text-ink-600">
              Driving instructors near{" "}
              {town === "All areas" ? "you" : town}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <label className="sr-only" htmlFor="filter-sort">
              Sort results
            </label>
            <select
              id="filter-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-10 rounded-xl bg-paper px-3 text-[13px] font-semibold text-ink-700 ring-1 ring-inset ring-ink-900/[0.07] transition focus:ring-brand-400"
            >
              <option value="rating">Top rated</option>
              <option value="price">Lowest price</option>
            </select>
          </div>
        </div>

        <div className="grid lg:grid-cols-[240px_minmax(0,1fr)]">
          {/* Filters */}
          <div className="border-b border-ink-900/[0.07] bg-white px-4 py-4 sm:px-5 lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[13px] font-bold uppercase tracking-[0.12em] text-ink-400">
                Filters
              </h3>
              <button
                type="button"
                onClick={reset}
                className="rounded-md text-[12px] font-semibold text-brand-600 transition hover:text-brand-500"
              >
                Reset
              </button>
            </div>

            <div className="mt-4 space-y-5">
              <div>
                <label
                  htmlFor="filter-town"
                  className="mb-1.5 block text-[12px] font-semibold text-ink-600"
                >
                  Location
                </label>
                <select
                  id="filter-town"
                  value={town}
                  onChange={(e) => setTown(e.target.value)}
                  className="h-10 w-full rounded-lg bg-paper px-2.5 text-[13px] font-medium text-ink-800 ring-1 ring-inset ring-ink-900/[0.07] transition focus:ring-brand-400"
                >
                  {TOWNS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="filter-price"
                    className="text-[12px] font-semibold text-ink-600"
                  >
                    Max price
                  </label>
                  <span className="font-display text-[12.5px] font-bold tabular-nums text-ink-900">
                    £{maxPrice}/hr
                  </span>
                </div>
                <input
                  id="filter-price"
                  type="range"
                  min={28}
                  max={45}
                  step={1}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-ink-100 accent-brand-600"
                />
              </div>

              <div>
                <span className="mb-1.5 block text-[12px] font-semibold text-ink-600">
                  Transmission
                </span>
                <div
                  role="group"
                  aria-label="Transmission"
                  className="grid grid-cols-3 gap-1 rounded-lg bg-paper p-1 ring-1 ring-inset ring-ink-900/[0.07]"
                >
                  {(["Any", "Manual", "Automatic"] as Gearbox[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      aria-pressed={gearbox === g}
                      onClick={() => setGearbox(g)}
                      className={cx(
                        "rounded-md py-1.5 text-[11.5px] font-bold transition duration-200",
                        gearbox === g
                          ? "bg-ink-900 text-white"
                          : "text-ink-500 hover:bg-white"
                      )}
                    >
                      {g === "Automatic" ? "Auto" : g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="filter-rating"
                  className="mb-1.5 block text-[12px] font-semibold text-ink-600"
                >
                  Minimum rating
                </label>
                <select
                  id="filter-rating"
                  value={minRating}
                  onChange={(e) => setMinRating(Number(e.target.value))}
                  className="h-10 w-full rounded-lg bg-paper px-2.5 text-[13px] font-medium text-ink-800 ring-1 ring-inset ring-ink-900/[0.07] transition focus:ring-brand-400"
                >
                  <option value={0}>Any rating</option>
                  <option value={4.5}>4.5 and above</option>
                  <option value={4.8}>4.8 and above</option>
                  <option value={5}>5.0 only</option>
                </select>
              </div>

              <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg bg-paper px-3 py-2.5 ring-1 ring-inset ring-ink-900/[0.07]">
                <span className="text-[12.5px] font-semibold text-ink-700">
                  Available this week
                </span>
                <span className="relative inline-flex">
                  <input
                    type="checkbox"
                    checked={thisWeek}
                    onChange={(e) => setThisWeek(e.target.checked)}
                    className="peer sr-only"
                  />
                  <span className="h-6 w-11 rounded-full bg-ink-200 transition-colors duration-200 peer-checked:bg-brand-600 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500" />
                  <span className="pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ease-[cubic-bezier(0.22,1.14,0.36,1)] peer-checked:translate-x-5" />
                </span>
              </label>
            </div>
          </div>

          {/* Results */}
          <div className="p-4 sm:p-5">
            <p
              aria-live="polite"
              className="mb-3 text-[12.5px] font-medium text-ink-400"
            >
              {results.length} instructor{results.length === 1 ? "" : "s"} match
              your search
            </p>

            {results.length === 0 ? (
              <div className="rounded-2xl bg-white p-8 text-center ring-1 ring-inset ring-ink-900/[0.07]">
                <p className="font-display text-[15px] font-bold text-ink-900">
                  No instructors match those filters
                </p>
                <p className="mx-auto mt-1.5 max-w-[38ch] text-[13.5px] text-ink-400">
                  In the real product we&rsquo;d widen the search radius and
                  notify you when a suitable instructor has availability.
                </p>
                <Button variant="secondary" className="mt-4" onClick={reset}>
                  Clear filters
                </Button>
              </div>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2">
                {results.map((i) => (
                  <li key={i.id}>
                    <article className="group flex h-full flex-col rounded-2xl bg-white p-4 ring-1 ring-inset ring-ink-900/[0.07] transition duration-300 ease-[cubic-bezier(0.22,1.14,0.36,1)] hover:-translate-y-1 hover:shadow-float">
                      <div className="flex items-start gap-3">
                        <Avatar
                          initials={i.initials}
                          name={i.name}
                          className="h-12 w-12 text-[15px]"
                          ring={false}
                        />
                        <div className="min-w-0 flex-1">
                          <h4 className="truncate font-display text-[15.5px] font-bold tracking-[-0.02em] text-ink-900">
                            {i.name}
                          </h4>
                          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px] text-ink-400">
                            <span className="inline-flex items-center gap-1">
                              <Stars rating={i.rating} className="h-3 w-3" />
                              <span className="font-bold text-ink-800">
                                {i.rating.toFixed(1)}
                              </span>
                            </span>
                            <span>·</span>
                            <span>{i.lessons} lessons</span>
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="font-display text-[17px] font-extrabold leading-none tabular-nums text-ink-900">
                            £{i.price}
                          </p>
                          <p className="mt-1 text-[10.5px] text-ink-400">
                            per hour
                          </p>
                        </div>
                      </div>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {i.transmissions.map((t) => (
                          <span
                            key={t}
                            className="rounded-md bg-paper px-2 py-1 text-[11px] font-semibold text-ink-600 ring-1 ring-inset ring-ink-900/[0.05]"
                          >
                            {t}
                          </span>
                        ))}
                        <span className="inline-flex items-center gap-1 rounded-md bg-paper px-2 py-1 text-[11px] font-semibold text-ink-600 ring-1 ring-inset ring-ink-900/[0.05]">
                          <Icon name="pin" className="h-3 w-3" />
                          {i.location}
                        </span>
                      </div>

                      <p className="mt-3 flex-1 text-[13px] leading-[1.6] text-ink-500">
                        “{i.quote}”
                      </p>

                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-ink-900/[0.06] pt-3.5">
                        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-brand-600">
                          <Icon name="clock" className="h-3.5 w-3.5" />
                          {i.nextAvailable}
                        </span>
                        <Button size="sm" onClick={() => setSelected(i)}>
                          View Profile
                        </Button>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <Reveal delay={100}>
        <p className="mt-6 text-center text-[12px] text-ink-300">
          Fictional instructor profiles created for this prototype.
        </p>
      </Reveal>

      <InstructorProfileModal
        instructor={selected}
        onClose={() => setSelected(null)}
      />
    </Section>
  );
}
