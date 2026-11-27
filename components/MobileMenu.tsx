"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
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
        className="-mr-2 inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-control px-2 text-[16px] font-medium text-ink"
      >
        {open ? (
          <X className="size-6" aria-hidden="true" />
        ) : (
          <Menu className="size-6" aria-hidden="true" />
        )}
        <span>{open ? site.brand.menuClose : site.brand.menuOpen}</span>
      </button>

      <div
        id="mobile-menu-panel"
        ref={panelRef}
        className={`absolute inset-x-0 top-full border-b border-mist bg-paper transition-[transform,opacity,visibility] duration-200 ease-out motion-reduce:transition-none ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label={site.brand.mainNavLabel} className="container-page py-6">
          <ul role="list" className="space-y-1">
            {site.nav.map((item) => {
              const active = pathname === item.href || pathname === `${item.href}/`;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="flex min-h-12 items-center font-serif text-[26px] font-medium text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Button href={env.bookingReview} className="mt-6 w-full">
            {site.brand.bookCall}
          </Button>
        </nav>
      </div>
    </div>
  );
}
