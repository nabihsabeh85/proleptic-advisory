type StatCalloutProps = {
  value: string;
  text: string;
  source: string;
  sourceHref: string;
};

export function StatCallout({ value, text, source, sourceHref }: StatCalloutProps) {
  return (
    <figure className="rounded-card border border-mist bg-white p-8 md:p-10">
      <p className="font-serif text-[72px] leading-none font-medium text-ink md:text-[96px]">
        {value}
      </p>
      <figcaption>
        <p className="mt-4 text-ink">{text}</p>
        <p className="text-small mt-4 text-slate">
          <a className="link" href={sourceHref} target="_blank" rel="noopener noreferrer">
            {source}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </figcaption>
    </figure>
  );
}
