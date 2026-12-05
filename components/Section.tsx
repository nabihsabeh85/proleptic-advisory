import type { ReactNode } from "react";

type Tone = "paper" | "white" | "ink";

const TONES: Record<Tone, string> = {
  white: "bg-white text-ink",
  paper: "bg-paper text-ink",
  ink: "bg-ink text-paper",
};

type SectionProps = {
  children: ReactNode;
  id?: string;
  tone?: Tone;
  reveal?: boolean;
  divider?: boolean;
  labelledBy?: string;
  className?: string;
  innerClassName?: string;
};

export function Section({
  children,
  id,
  tone = "white",
  divider = false,
  labelledBy,
  className = "",
  innerClassName = "",
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${TONES[tone]} py-20 md:py-28 ${className}`}
    >
      <div
        className={`container-page ${divider ? "rule pt-12 md:pt-16" : ""} ${innerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
