import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";
import { site } from "@/content/site";

export function Hero() {
  const { hero } = site.home;
  return (
    <section aria-labelledby="hero-title" className="bg-paper pt-[72px] md:pt-[112px]">
      <div className="container-page">
        <Eyebrow>{hero.eyebrow}</Eyebrow>
        <h1 id="hero-title" className="text-display mt-6 max-w-[20ch] md:max-w-[22ch]">
          {hero.title}
        </h1>
        <p className="text-body-lg measure mt-6">{hero.body}</p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button href={hero.primary.href}>{hero.primary.label}</Button>
          <Button href={hero.secondary.href} variant="secondary">
            {hero.secondary.label}
          </Button>
        </div>

        <div className="mt-[72px] flex items-center md:mt-[112px]" aria-hidden="true">
          <span className="h-px flex-1 bg-ink" />
          <span className="dot ml-3 size-2" />
        </div>
      </div>
    </section>
  );
}
