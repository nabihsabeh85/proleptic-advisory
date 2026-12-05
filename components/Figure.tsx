import type { Photo } from "@/content/site";

type FigureProps = {
  photo: Photo;
  priority?: boolean;
  className?: string;
  /** 4:5 by default, as a matted plate; "wide" is 21:9 for a band. */
  ratio?: "default" | "wide";
};

/**
 * A photograph set as a plate: white mat, toned to the brand, with a small
 * caption and credit beneath. Placeholder imagery until the firm's own
 * photographs replace it.
 */
export function Figure({
  photo,
  priority = false,
  className = "",
  ratio = "default",
}: FigureProps) {
  const aspect = ratio === "wide" ? "aspect-[21/9]" : "aspect-[4/5]";
  return (
    <figure className={`sheet-white p-4 md:p-5 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export; sizes are pre-generated */}
      <img
        src={`/images/${photo.file}-800.webp`}
        srcSet={`/images/${photo.file}-800.webp 800w, /images/${photo.file}-1600.webp 1600w`}
        sizes="(min-width: 1184px) 560px, 100vw"
        width={1600}
        height={ratio === "wide" ? 686 : 2000}
        alt={photo.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`${aspect} w-full object-cover mix-blend-multiply brightness-[1.12] contrast-[0.98] grayscale`}
      />
      <figcaption className="index-number mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1">
        <span className="text-ink">{photo.caption}</span>
        <span>{photo.credit}</span>
      </figcaption>
    </figure>
  );
}
