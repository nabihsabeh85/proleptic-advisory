import Link from "next/link";
import type { ReactNode } from "react";
import { isExternal } from "@/lib/env";
import { site } from "@/content/site";

type Variant = "primary" | "secondary" | "onDark";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: "btn btn-primary",
  secondary: "btn btn-secondary",
  onDark: "btn btn-on-dark",
};

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type LinkButtonProps = CommonProps & {
  href: string;
  onClick?: never;
  type?: never;
  disabled?: never;
};
type ActionButtonProps = CommonProps & {
  href?: undefined;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function Button(props: LinkButtonProps | ActionButtonProps) {
  const { variant = "primary", className = "", children } = props;
  const classes = `${VARIANT_CLASSES[variant]} ${className}`.trim();

  if (props.href !== undefined) {
    const { href } = props;
    if (isExternal(href)) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
          {children}
          <span className="sr-only"> {site.brand.opensInNewTab}</span>
        </a>
      );
    }
    if (href.startsWith("#")) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      className={classes}
      onClick={props.onClick}
      disabled={props.disabled}
    >
      {children}
    </button>
  );
}
