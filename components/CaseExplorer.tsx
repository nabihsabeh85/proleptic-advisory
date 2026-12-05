"use client";

import Link from "next/link";
import { Fragment } from "react";
import { DotList } from "@/components/DotList";
import { site } from "@/content/site";
import { useTabs } from "@/lib/useTabs";

/**
 * Before and after, one case at a time, set on an enclosed sheet. Where two
 * comparable times exist, a pair of rules shows the drop to scale.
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
    <div className="grid gap-10 md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:gap-20">
      <div className="md:sticky md:top-28 md:self-start">
        <h2 id="explorer-title" className="text-h2">
          {explorer.title}
        </h2>
        <p className="mt-5 text-slate">{explorer.intro}</p>
        <div
          role="tablist"
          aria-label={explorer.tabsLabel}
          className="mt-8 flex flex-wrap gap-x-6 gap-y-2"
        >
          {explorer.items.map((entry, index) => {
            const selected = index === active;
            return (
              <Fragment key={entry.slug}>
                <button
                  {...tabProps(index)}
                  className={`index-number min-h-11 cursor-pointer border-b pb-px transition-colors duration-150 motion-reduce:transition-none ${
                    selected
                      ? "border-coral text-ink"
                      : "border-transparent text-slate hover:text-ink"
                  }`}
                >
                  {entry.label}
                </button>
              </Fragment>
            );
          })}
        </div>
      </div>

      <div
        key={item.slug}
        {...panelProps}
        className="animate-panel sheet px-6 py-8 focus-visible:outline-offset-8 md:px-12 md:py-10"
      >
        <h3 className="text-h3 max-w-[26ch]">{study?.title}</h3>
        {study ? (
          <p className="text-small mt-2">
            {study.function} · {study.platform}
          </p>
        ) : null}

        <dl className="mt-8 grid gap-8 sm:grid-cols-2">
          <div className="rule-soft pt-4">
            <dt className="index-number">{explorer.before}</dt>
            <dd className="mt-3 text-ink">{item.before}</dd>
          </div>
          <div className="rule pt-4">
            <dt className="index-number">{explorer.after}</dt>
            <dd className="mt-3 text-ink">{item.after}</dd>
          </div>
        </dl>

        {compare ? (
          <figure
            className="mt-8"
            aria-label={`${compare.beforeLabel} before, ${compare.afterLabel} after`}
          >
            <div className="grid grid-cols-[80px_1fr] items-center gap-4">
              <span className="text-small" aria-hidden="true">
                {compare.beforeLabel}
              </span>
              <span className="block h-2 w-full bg-mist" aria-hidden="true" />
              <span className="text-small text-ink" aria-hidden="true">
                {compare.afterLabel}
              </span>
              <span className="block h-2 w-full" aria-hidden="true">
                <span
                  className="block h-full bg-ink"
                  style={{ width: `${afterWidth}%` }}
                />
              </span>
            </div>
          </figure>
        ) : null}

        <div className="rule-soft mt-8 pt-6">
          <p className="running-head">{explorer.built}</p>
          {study ? <DotList items={study.built} className="mt-4 text-[17px]" /> : null}
          <Link
            href={`/case-studies#${item.slug}`}
            className="index-number mt-6 inline-flex min-h-11 items-center border-b border-transparent pb-px text-ink no-underline hover:border-coral"
          >
            {explorer.readMore}
          </Link>
        </div>
      </div>
    </div>
  );
}
