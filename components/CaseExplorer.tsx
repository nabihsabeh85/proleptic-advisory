"use client";

import Link from "next/link";
import { Fragment } from "react";
import { DotList } from "@/components/DotList";
import { site } from "@/content/site";
import { useTabs } from "@/lib/useTabs";

/**
 * Pick a function, see the before and after. Where the case study gives two
 * comparable times, a pair of bars shows the drop to scale.
 */
export function CaseExplorer() {
  const { explorer } = site.home;
  const { active, tabProps, panelProps } = useTabs(explorer.items.length, "cases");
  const item = explorer.items[active];
  const study = site.caseStudies.find((s) => s.slug === item.slug);
  const compare = "compare" in item ? item.compare : undefined;
  const afterWidth = compare
    ? Math.max((compare.afterMinutes / compare.beforeMinutes) * 100, 1.5)
    : 0;

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <p className="index-number text-mist uppercase">{explorer.eyebrow}</p>
          <h2 id="cases-title" className="text-h2 mt-4 text-paper">
            {explorer.title}
          </h2>
        </div>
        <p className="text-mist">{explorer.intro}</p>
      </div>

      <div
        role="tablist"
        aria-label={explorer.tabsLabel}
        className="mt-10 flex gap-2 overflow-x-auto border-b border-slate pb-px"
      >
        {explorer.items.map((entry, index) => {
          const selected = index === active;
          return (
            <Fragment key={entry.slug}>
              <button
                {...tabProps(index)}
                className={`-mb-px min-h-11 shrink-0 cursor-pointer border-b-2 px-4 pb-3 text-[16px] font-semibold transition-colors duration-200 motion-reduce:transition-none ${
                  selected
                    ? "border-coral text-paper"
                    : "border-transparent text-mist hover:text-paper"
                }`}
              >
                {entry.label}
              </button>
            </Fragment>
          );
        })}
      </div>

      <div
        key={item.slug}
        {...panelProps}
        className="animate-panel grid gap-12 pt-10 focus-visible:outline-offset-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-20"
      >
        <div>
          {study ? (
            <p className="index-number text-mist uppercase">{study.platform}</p>
          ) : null}
          <h3 className="mt-4 font-serif text-[28px] leading-[1.2] font-medium text-paper md:text-[36px]">
            {study?.title}
          </h3>

          <dl className="mt-10 grid gap-8 sm:grid-cols-2">
            <div className="border-t border-slate pt-4">
              <dt className="index-number text-mist uppercase">{explorer.before}</dt>
              <dd className="mt-3 text-paper">{item.before}</dd>
            </div>
            <div className="border-t border-coral pt-4">
              <dt className="index-number text-coral uppercase">{explorer.after}</dt>
              <dd className="mt-3 text-paper">{item.after}</dd>
            </div>
          </dl>

          {compare ? (
            <figure
              className="mt-10"
              aria-label={`${compare.beforeLabel} before, ${compare.afterLabel} after`}
            >
              <div className="grid grid-cols-[72px_1fr] items-center gap-4">
                <span className="text-small text-mist" aria-hidden="true">
                  {compare.beforeLabel}
                </span>
                <span
                  className="block h-3 w-full origin-left bg-slate"
                  aria-hidden="true"
                />
                <span className="text-small font-semibold text-paper" aria-hidden="true">
                  {compare.afterLabel}
                </span>
                <span className="block h-3 w-full" aria-hidden="true">
                  <span
                    className="animate-bar block h-full origin-left bg-coral"
                    style={{ width: `${afterWidth}%` }}
                  />
                </span>
              </div>
            </figure>
          ) : null}
        </div>

        <div className="border-t border-slate pt-6 md:mt-2">
          <p className="running-head text-paper">{explorer.built}</p>
          {study ? (
            <DotList items={study.built} tone="dark" className="mt-5 text-[16px]" />
          ) : null}
          <Link
            href={`/case-studies#${item.slug}`}
            className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-paper underline decoration-coral decoration-2 underline-offset-[4px]"
          >
            {explorer.readMore}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <p className="mt-12 border-t border-slate pt-6">
        <Link
          href={explorer.allLink.href}
          className="inline-flex min-h-11 items-center gap-2 font-semibold text-paper underline decoration-coral decoration-2 underline-offset-[4px]"
        >
          {explorer.allLink.label}
          <span aria-hidden="true">→</span>
        </Link>
      </p>
    </div>
  );
}
