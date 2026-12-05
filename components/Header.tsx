"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { MobileMenu } from "@/components/MobileMenu";
import { site } from "@/content/site";
import { env } from "@/lib/env";
import { isExternal } from "@/lib/env";

const navClass =
  "index-number inline-flex min-h-11 items-center text-ink no-underline hover:underline hover:decoration-coral hover:underline-offset-[6px]";

export function Header() {
  const pathname = usePathname();
  const external = isExternal(env.bookingReview);

  return (
    <header className="bg-white">
      <div className="container-page flex h-20 items-center justify-between gap-8 md:h-24">
        <Link
          href="/"
          className="-mx-1 flex items-center px-1"
          aria-label={site.brand.logoAlt}
        >
          <Logo variant="light" size="md" priority />
        </Link>

        <nav
          aria-label={site.brand.mainNavLabel}
          className="hidden items-center gap-9 md:flex"
        >
          <ul role="list" className="flex items-center gap-9">
            {site.nav.map((item) => {
              const active = pathname === item.href || pathname === `${item.href}/`;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`${navClass} ${active ? "underline decoration-coral underline-offset-[6px]" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a
            href={env.bookingReview}
            className={`${navClass} border-b border-ink pb-px hover:border-coral`}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {site.brand.bookCall}
            {external ? (
              <span className="sr-only"> {site.brand.opensInNewTab}</span>
            ) : null}
          </a>
        </nav>

        <MobileMenu />
      </div>
    </header>
  );
}
