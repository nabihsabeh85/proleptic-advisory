import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/content/site";
import { env } from "@/lib/env";

const linkClass =
  "inline-flex min-h-11 items-center text-paper underline decoration-coral decoration-2 underline-offset-[3px] [overflow-wrap:anywhere]";

export function Footer() {
  return (
    <footer className="bg-ink py-16 text-paper md:py-20">
      <div className="container-page">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <Logo variant="reverse" size="md" />
            <p className="mt-6 font-serif text-[22px] text-paper">{site.brand.tagline}</p>
            <p className="text-small mt-4 max-w-[40ch] text-mist">
              {site.brand.serviceArea}
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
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

        <p className="text-small mt-12 border-t border-slate pt-6 text-mist">
          {site.brand.copyright}
        </p>
      </div>
    </footer>
  );
}
