import Link from "next/link";
import { Button } from "@/components/Button";
import { HoursStatement } from "@/components/HoursStatement";
import { Ledger } from "@/components/Ledger";
import { site } from "@/content/site";

/**
 * The letter and its enclosure. One measured column carries the claim and
 * then the statement of hours; the margin index pins beside them while they
 * scroll, as marginalia would, and releases after the enclosure.
 */
export function Hero() {
  const { hero, stats } = site.home;
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-white pt-14 pb-20 md:pt-24 md:pb-28"
    >
      <div className="container-page">
        <div className="grid gap-14 md:grid-cols-[minmax(0,1fr)_240px] md:gap-x-20 md:gap-y-28 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-x-28">
          <div className="max-w-[640px] min-w-0 md:ml-[clamp(0px,8vw,120px)]">
            <h1 id="hero-title" className="text-display">
              {hero.title}
            </h1>
            <p className="text-body-lg mt-8 text-slate">{hero.body}</p>
            <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-9">
              <Button href={hero.primary.href}>{hero.primary.label}</Button>
              <Link
                href={hero.secondary.href}
                className="index-number inline-flex min-h-11 items-center border-b border-coral pb-px text-ink no-underline"
              >
                {hero.secondary.label}
              </Link>
            </div>
          </div>

          <aside
            aria-label={stats.title}
            className="md:sticky md:top-24 md:row-span-2 md:self-start md:pt-3"
          >
            <Ledger items={stats.items} caption={stats.note} />
          </aside>

          <HoursStatement className="min-w-0" />
        </div>
      </div>
    </section>
  );
}
