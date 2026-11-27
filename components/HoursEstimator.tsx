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
        <label htmlFor={id} className="text-[16px] text-ink">
          {label}
        </label>
        <output htmlFor={id} className="numeral text-[24px]">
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
        className="range mt-4 w-full"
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
 * A plain calculator: four inputs, two outputs, assumptions in the open.
 * Gives a visitor their own number to bring to a call.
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
    <div className="grid gap-12 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-16">
      <div>
        <p className="index-number uppercase">{copy.eyebrow}</p>
        <h2 id="estimator-title" className="text-h2 mt-4">
          {copy.title}
        </h2>
        <p className="mt-5 max-w-[36ch]">{copy.intro}</p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,300px)] lg:gap-14">
        <div className="space-y-6">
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

        <div className="self-start bg-ink p-8 text-paper" aria-live="polite">
          <p className="index-number text-mist uppercase">{copy.results.hours}</p>
          <p className="numeral mt-3 text-[56px] text-paper tabular-nums md:text-[64px]">
            {number.format(hoursBack)}
          </p>
          <p className="index-number mt-8 text-mist uppercase">{copy.results.value}</p>
          <p className="numeral mt-3 text-[40px] text-paper tabular-nums">
            {money.format(value)}
          </p>
          <Link href={copy.cta.href} className="btn btn-on-dark mt-10 w-full">
            {copy.cta.label}
          </Link>
        </div>

        <p className="text-small lg:col-span-2">{copy.note}</p>
      </div>
    </div>
  );
}
