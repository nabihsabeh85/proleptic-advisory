"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button";
import { site } from "@/content/site";
import { env } from "@/lib/env";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu() {
  const pathname = usePathname();
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;
  const setOpen = useCallback(
    (value: boolean) => setOpenedAt(value ? pathname : null),
    [pathname],
  );
  const wrapperRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(
    (returnFocus: boolean) => {
      setOpen(false);
      if (returnFocus) toggleRef.current?.focus();
    },
    [setOpen],
  );

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close(true);
        return;
      }
      if (event.key !== "Tab") return;
      const nodes = [
        ...(toggleRef.current ? [toggleRef.current] : []),
        ...Array.from(panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []),
      ];
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const current = document.activeElement;
      if (event.shiftKey && current === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      } else if (!wrapperRef.current?.contains(current)) {
        event.preventDefault();
        first.focus();
      }
    };

    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onChange);
    };
  }, [open, close, setOpen]);

  return (
    <div ref={wrapperRef} className="md:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        onClick={() => (open ? close(false) : setOpen(true))}
        className="index-number -mr-2 inline-flex min-h-11 min-w-11 items-center justify-center px-2 text-ink"
      >
        {open ? site.brand.menuClose : site.brand.menuOpen}
      </button>

      <div
        id="mobile-menu-panel"
        ref={panelRef}
        className={`absolute inset-x-0 top-full z-40 border-t border-ink bg-white transition-[opacity,visibility] duration-200 ease-out motion-reduce:transition-none ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label={site.brand.mainNavLabel} className="container-page py-8">
          <ul role="list">
            {site.nav.map((item) => {
              const active = pathname === item.href || pathname === `${item.href}/`;
              return (
                <li key={item.href} className="rule-soft">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="text-h3 flex min-h-14 items-center"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Button href={env.bookingReview} className="mt-8 w-full">
            {site.brand.bookCall}
          </Button>
        </nav>
      </div>
    </div>
  );
}
