"use client";

import Link from "next/link";
import { Fragment } from "react";
import { site } from "@/content/site";
import { useTabs } from "@/lib/useTabs";

/**
 * Three services as tabs. The index numbers on the left echo the editorial
 * system; the panel swaps with a short fade.
 */
export function ServiceTabs() {
  const { services } = site.home;
  const { active, tabProps, panelProps } = useTabs(services.items.length, "services");
  const item = services.items[active];

  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-16">
      <div>
        <p className="index-number uppercase">{services.eyebrow}</p>
        <h2 id="services-title" className="text-h2 mt-4">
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
                  className={`group flex shrink-0 cursor-pointer items-baseline gap-4 border-ink py-3 text-left transition-colors duration-200 motion-reduce:transition-none max-md:justify-center max-md:rounded-control max-md:border max-md:px-1 max-md:text-center md:border-t md:py-5 ${
                    selected ? "max-md:bg-ink max-md:text-paper" : "max-md:bg-transparent"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`index-number hidden md:inline ${selected ? "text-coral" : ""}`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`text-[15px] leading-tight font-semibold md:font-serif md:text-[26px] md:font-medium ${
                      selected
                        ? "md:text-ink"
                        : "max-md:text-ink md:text-slate md:group-hover:text-ink"
                    }`}
                  >
                    {service.label}
                  </span>
                </button>
              </Fragment>
            );
          })}
        </div>
      </div>

      <div
        key={item.id}
        {...panelProps}
        className="animate-panel rule self-start pt-8 focus-visible:outline-offset-8 md:mt-[88px]"
      >
        <p className="font-serif text-[26px] leading-[1.3] font-medium text-ink md:text-[32px]">
          {item.summary}
        </p>
        <ul role="list" className="mt-8 grid gap-x-10 sm:grid-cols-2">
          {item.points.map((point) => (
            <li key={point} className="rule-soft flex items-baseline gap-3 py-4 text-ink">
              <span className="dot size-1.5 translate-y-[-2px]" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
        <Link
          href={item.link.href}
          className="link mt-8 inline-flex min-h-11 items-center gap-2 font-semibold"
        >
          {item.link.label}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
