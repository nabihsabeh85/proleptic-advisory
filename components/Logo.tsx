import Image from "next/image";
import assets from "@/lib/logo-assets.json";
import { site } from "@/content/site";

type Variant = "light" | "reverse";
type Size = "sm" | "md" | "lg";

type Asset = {
  png: { width: number; height: number };
  svg?: { width: number; height: number };
};

const FILES: Record<Variant, string> = {
  light: "logo-primary",
  reverse: "logo-reverse",
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: "h-[30px]",
  md: "h-[30px] md:h-9",
  lg: "h-12 md:h-16",
};

type LogoProps = {
  variant?: Variant;
  size?: Size;
  priority?: boolean;
  className?: string;
};

export function Logo({
  variant = "light",
  size = "md",
  priority = false,
  className = "",
}: LogoProps) {
  const asset = assets[variant] as Asset;
  const useSvg = Boolean(asset.svg);
  const dimensions = asset.svg ?? asset.png;
  const src = `/brand/${FILES[variant]}.${useSvg ? "svg" : "png"}`;

  return (
    <Image
      src={src}
      alt={site.brand.logoAlt}
      width={dimensions.width}
      height={dimensions.height}
      priority={priority}
      className={`${SIZE_CLASSES[size]} w-auto max-w-none ${className}`}
    />
  );
}
