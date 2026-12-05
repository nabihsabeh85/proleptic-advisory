import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/content/site";
import { env } from "@/lib/env";

const linkClass =
  "index-number inline-flex min-h-11 items-center text-ink no-underline hover:underline hover:decoration-coral hover:underline-offset-[6px] [overflow-wrap:anywhere]";

export function Footer() {
  return (
    <footer className="bg-white">
      <div className="container-page">
        <div className="rule grid gap-12 pt-12 pb-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:pb-24">
          <div>
            <Logo variant="light" size="md" />
            <p className="text-h3 mt-8 max-w-[22ch]">{site.brand.tagline}</p>
            <p className="text-small mt-6 max-w-[44ch]">{site.brand.serviceArea}</p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            <nav aria-label={site.brand.footerNavLabel}>
              <ul role="list" className="space-y-1">
                {site.footerNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <ul role="list" className="space-y-1">
              <li>
                <a href={`mailto:${env.contactEmail}`} className={linkClass}>
                  {env.contactEmail}
                </a>
              </li>
              {env.linkedinUrl ? (
                <li>
                  <a
                    href={env.linkedinUrl}
                    className={linkClass}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {site.brand.linkedinLabel}
                    <span className="sr-only"> {site.brand.opensInNewTab}</span>
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
        <p className="text-small rule-soft py-6">{site.brand.copyright}</p>
      </div>
    </footer>
  );
}
