import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

export function Eyebrow({ children, tone = "light", className = "" }: EyebrowProps) {
  const color = tone === "dark" ? "text-paper" : "text-slate";
  return (
    <p
      className={`flex items-center gap-2.5 text-[13px] leading-[1.4] font-semibold tracking-[0.18em] uppercase ${color} ${className}`}
    >
      <span className="dot size-1.5" aria-hidden="true" />
      {children}
    </p>
  );
}
