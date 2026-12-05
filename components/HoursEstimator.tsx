"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { site } from "@/content/site";

const WORKING_WEEKS = 46;

type SliderProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (value: number) => string;
  onChange: (value: number) => void;
};

function Slider({ label, value, min, max, step, format, onChange }: SliderProps) {
  const id = useId();
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div className="rule-soft pt-5">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-ink">
          {label}
        </label>
        <output htmlFor={id} className="numeral text-[22px]">
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="range mt-3 w-full"
        style={{ ["--fill" as string]: `${fill}%` }}
      />
    </div>
  );
}

const number = new Intl.NumberFormat("en-US");
const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/**
 * A printed form: four inputs, two totals, assumptions in the footnote.
 */
export function HoursEstimator() {
  const copy = site.home.estimator;
  const [people, setPeople] = useState(6);
  const [hours, setHours] = useState(5);
  const [share, setShare] = useState(50);
  const [rate, setRate] = useState(75);

  const hoursBack = Math.round(people * hours * WORKING_WEEKS * (share / 100));
  const value = hoursBack * rate;

  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:gap-20">
      <div className="md:sticky md:top-28 md:self-start">
        <h2 id="estimator-title" className="text-h2">
          {copy.title}
        </h2>
        <p className="mt-5 max-w-[34ch] text-slate">{copy.intro}</p>
      </div>

      <div className="sheet px-6 py-8 md:px-12 md:py-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,260px)] lg:gap-14">
          <div className="space-y-5">
            <Slider
              label={copy.fields.people}
              value={people}
              min={1}
              max={50}
              step={1}
              format={(v) => String(v)}
              onChange={setPeople}
            />
            <Slider
              label={copy.fields.hours}
              value={hours}
              min={1}
              max={20}
              step={1}
              format={(v) => `${v} h`}
              onChange={setHours}
            />
            <Slider
              label={copy.fields.share}
              value={share}
              min={10}
              max={90}
              step={5}
              format={(v) => `${v}%`}
              onChange={setShare}
            />
            <Slider
              label={copy.fields.rate}
              value={rate}
              min={25}
              max={250}
              step={5}
              format={(v) => money.format(v)}
              onChange={setRate}
            />
          </div>

          <div className="rule self-start pt-5" aria-live="polite">
            <p className="index-number">{copy.results.hours}</p>
            <p className="numeral mt-3 text-[52px] tabular-nums">
              {number.format(hoursBack)}
            </p>
            <p className="index-number mt-8">{copy.results.value}</p>
            <p className="numeral mt-3 text-[36px] tabular-nums">{money.format(value)}</p>
          </div>
        </div>
        <div className="rule-soft mt-8 flex flex-col gap-6 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-small max-w-[52ch]">{copy.note}</p>
          <Link href={copy.cta.href} className="btn btn-primary shrink-0">
            {copy.cta.label}
          </Link>
        </div>
      </div>
    </div>
  );
}
