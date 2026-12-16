import { Logo } from "@/components/Logo";
import { site } from "@/content/site";

/**
 * The About page's enclosed document: a short letter from the firm to the
 * reader, on the same paper sheet as the home page's statement. It is signed
 * by the firm, never by a person.
 */
export function FirmLetter({ className = "" }: { className?: string }) {
  const letter = site.about.letter;

  return (
    <article
      className={`sheet settle px-6 py-8 md:px-14 md:py-12 ${className}`}
      aria-labelledby="letter-title"
    >
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-ink pb-6">
        <Logo variant="light" size="sm" />
        <h2 id="letter-title" className="index-number text-right">
          {letter.label}
        </h2>
      </header>

      <p className="text-body-lg mt-10 italic">{letter.salutation}</p>

      <div className="mt-6 max-w-[60ch] space-y-5 text-ink">
        {letter.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <p className="text-h3 mt-10">{letter.signature}</p>
      <p className="index-number mt-2">{letter.place}</p>

      <footer className="rule-soft mt-10 pt-6">
        <p className="max-w-[60ch] text-slate">
          <span className="text-ink italic">{letter.postscriptLabel}</span>{" "}
          {letter.postscript}
        </p>
        <p className="text-small mt-6">{letter.source}</p>
      </footer>
    </article>
  );
}
