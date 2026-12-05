"use client";

import Link from "next/link";
import { Fragment } from "react";
import { site } from "@/content/site";
import { useTabs } from "@/lib/useTabs";

/**
 * Three services as a contents list on the left; the chosen one reads on the
 * right. Typographic tabs, no chrome.
 */
export function ServiceTabs() {
  const { services } = site.home;
  const { active, tabProps, panelProps } = useTabs(services.items.length, "services");
  const item = services.items[active];

  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:gap-20">
      <div>
        <h2 id="services-title" className="text-h2">
          {services.title}
        </h2>
        <div
          role="tablist"
          aria-label={services.tabsLabel}
          aria-orientation="vertical"
          className="mt-10 grid grid-cols-3 gap-2 md:flex md:flex-col md:gap-0"
        >
          {services.items.map((service, index) => {
            const selected = index === active;
            return (
              <Fragment key={service.id}>
                <button
                  {...tabProps(index)}
                  className={`group cursor-pointer text-left transition-colors duration-150 motion-reduce:transition-none max-md:min-h-11 max-md:border max-md:border-ink max-md:px-2 max-md:text-center md:border-t md:border-mist md:py-5 ${
                    selected
                      ? "max-md:bg-ink max-md:text-white"
                      : "max-md:bg-transparent max-md:text-ink"
                  }`}
                >
                  <span
                    className={`block font-sans text-[14px] font-semibold md:font-[family-name:var(--font-display)] md:text-[26px] md:leading-tight md:font-normal ${
                      selected ? "md:text-ink" : "md:text-slate md:group-hover:text-ink"
                    }`}
                  >
                    {service.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`mt-2 hidden h-px w-10 bg-coral transition-opacity duration-150 md:block ${selected ? "opacity-100" : "opacity-0"}`}
                  />
                </button>
              </Fragment>
            );
          })}
        </div>
      </div>

      <div
        key={item.id}
        {...panelProps}
        className="animate-panel rule self-start pt-8 focus-visible:outline-offset-8 md:mt-[76px]"
      >
        <p className="text-h3 max-w-[32ch]">{item.summary}</p>
        <ul role="list" className="mt-8 grid gap-x-12 sm:grid-cols-2">
          {item.points.map((point) => (
            <li key={point} className="rule-soft py-4 text-ink">
              {point}
            </li>
          ))}
        </ul>
        <Link
          href={item.link.href}
          className="index-number mt-8 inline-flex min-h-11 items-center border-b border-coral pb-px text-ink no-underline"
        >
          {item.link.label}
        </Link>
      </div>
    </div>
  );
}
