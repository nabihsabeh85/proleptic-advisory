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
 * Running-head layout: the section title sits in a narrow left column like a
 * margin note; the content runs in the wider right column. On small screens
 * the two stack.
 */
export function SplitSection({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = "paper",
  divider = true,
  reveal = true,
  wide = false,
}: SplitSectionProps) {
  const dark = tone === "ink";
  const titleId = `${id}-title`;
  return (
    <Section tone={tone} divider={divider} reveal={reveal} labelledBy={titleId}>
      <div
        className={`grid gap-10 md:gap-16 ${
          wide
            ? "md:grid-cols-[minmax(0,240px)_minmax(0,1fr)]"
            : "md:grid-cols-[minmax(0,320px)_minmax(0,1fr)]"
        }`}
      >
        <div className="md:sticky md:top-28 md:self-start">
          {eyebrow ? (
            <p className={`index-number mb-4 uppercase ${dark ? "text-mist" : ""}`}>
              {eyebrow}
            </p>
          ) : null}
          <h2 id={titleId} className={`text-h2 ${dark ? "text-paper" : ""}`}>
            {title}
          </h2>
          {intro ? (
            <p className={`mt-5 max-w-[36ch] ${dark ? "text-mist" : ""}`}>{intro}</p>
          ) : null}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </Section>
  );
}
