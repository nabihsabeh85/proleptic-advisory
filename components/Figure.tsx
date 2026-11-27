import type { Photo } from "@/content/site";

type FigureProps = {
  photo: Photo;
  priority?: boolean;
  className?: string;
  /** 16:10 by default; "wide" is 21:9 for full-width editorial bands. */
  ratio?: "default" | "wide";
};

/**
 * A photograph set like a plate in a report: hairline rule above, the image,
 * then a small caption with the credit. No rounded corners, no shadow.
 */
export function Figure({
  photo,
  priority = false,
  className = "",
  ratio = "default",
}: FigureProps) {
  const aspect = ratio === "wide" ? "aspect-[21/9]" : "aspect-[16/10]";
  return (
    <figure className={`rule pt-4 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export; sizes are pre-generated */}
      <img
        src={`/images/${photo.file}-800.webp`}
        srcSet={`/images/${photo.file}-800.webp 800w, /images/${photo.file}-1600.webp 1600w`}
        sizes="(min-width: 1184px) 1120px, 100vw"
        width={1600}
        height={1000}
        alt={photo.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`${aspect} w-full object-cover`}
      />
      <figcaption className="index-number mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 tracking-normal normal-case">
        <span className="text-ink">{photo.caption}</span>
        <span>{photo.credit}</span>
      </figcaption>
    </figure>
  );
}
