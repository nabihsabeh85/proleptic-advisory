import { Button } from "@/components/Button";
import { Ledger } from "@/components/Ledger";
import { site } from "@/content/site";

/**
 * Two columns: the claim on the left, the evidence on the right. The ledger
 * does the work a hero image would do on a site that had one.
 */
export function Hero() {
  const { hero, stats } = site.home;
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-paper pt-14 pb-20 md:pt-24 md:pb-28"
    >
      <div className="container-page">
        <div className="grid gap-14 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-20 lg:gap-28">
          <div>
            <p className="index-number uppercase">{hero.eyebrow}</p>
            <h1
              id="hero-title"
              className="text-display mt-7 max-w-[16ch] text-[44px] md:text-[68px] lg:text-[76px]"
            >
              {hero.title}
            </h1>
            <p className="text-body-lg mt-8 max-w-[52ch]">{hero.body}</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <Button href={hero.primary.href}>{hero.primary.label}</Button>
              <a
                href={hero.secondary.href}
                className="link inline-flex min-h-11 items-center font-semibold"
              >
                {hero.secondary.label}
                <span aria-hidden="true" className="ml-2">
                  →
                </span>
              </a>
            </div>
          </div>

          <div className="md:pt-3">
            <p className="index-number uppercase">{stats.eyebrow}</p>
            <Ledger items={stats.items} caption={stats.note} className="mt-5" />
          </div>
        </div>
      </div>
    </section>
  );
}
