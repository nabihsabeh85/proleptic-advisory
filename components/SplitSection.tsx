import type { ReactNode } from "react";
import { Section } from "@/components/Section";

type SplitSectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
  tone?: "paper" | "white" | "ink";
  divider?: boolean;
  reveal?: boolean;
  wide?: boolean;
};

/**
 * Running-head layout: the section title sits in the left margin like a
 * heading in a letter; the content runs in the wider right column.
 */
export function SplitSection({
  id,
  title,
  intro,
  children,
  tone = "white",
  divider = true,
  wide = false,
}: SplitSectionProps) {
  const dark = tone === "ink";
  const titleId = `${id}-title`;
  return (
    <Section tone={tone} divider={divider} labelledBy={titleId}>
      <div
        className={`grid gap-10 md:gap-20 ${
          wide
            ? "md:grid-cols-[minmax(0,260px)_minmax(0,1fr)]"
            : "md:grid-cols-[minmax(0,340px)_minmax(0,1fr)]"
        }`}
      >
        <div className="md:sticky md:top-28 md:self-start">
          <h2 id={titleId} className={`text-h2 ${dark ? "text-paper" : ""}`}>
            {title}
          </h2>
          {intro ? (
            <p className={`mt-5 max-w-[34ch] ${dark ? "text-mist" : "text-slate"}`}>
              {intro}
            </p>
          ) : null}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </Section>
  );
}
