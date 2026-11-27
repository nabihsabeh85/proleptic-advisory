"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";
import { MobileMenu } from "@/components/MobileMenu";
import { site } from "@/content/site";
import { env } from "@/lib/env";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-paper ${
        scrolled ? "border-mist" : "border-transparent"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 md:h-20">
        <Link
          href="/"
          className="-mx-1 flex items-center px-1"
          aria-label={site.brand.logoAlt}
        >
          <Logo variant="light" size="md" priority />
        </Link>

        <nav
          aria-label={site.brand.mainNavLabel}
          className="hidden items-center gap-8 md:flex"
        >
          <ul role="list" className="flex items-center gap-8">
            {site.nav.map((item) => {
              const active = pathname === item.href || pathname === `${item.href}/`;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center text-[16px] font-medium text-ink ${
                      active
                        ? "link"
                        : "hover:underline hover:decoration-coral hover:decoration-2 hover:underline-offset-[6px]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Button href={env.bookingReview}>{site.brand.bookCall}</Button>
        </nav>

        <MobileMenu />
      </div>
    </header>
  );
}
