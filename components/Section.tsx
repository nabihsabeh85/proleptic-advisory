import type { ReactNode } from "react";

type Tone = "paper" | "white" | "ink";

const TONES: Record<Tone, string> = {
  paper: "bg-paper text-slate",
  white: "bg-white text-slate",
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
  tone = "paper",
  reveal = true,
  divider = false,
  labelledBy,
  className = "",
  innerClassName = "",
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-reveal={reveal ? "" : undefined}
      className={`${TONES[tone]} py-[72px] md:py-[112px] ${divider ? "border-t border-mist" : ""} ${className}`}
    >
      <div className={`container-page ${innerClassName}`}>{children}</div>
    </section>
  );
}
