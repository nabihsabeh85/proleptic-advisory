"use client";

import { useCallback, useRef, useState, type KeyboardEvent } from "react";

/**
 * WAI-ARIA tabs with automatic activation: arrow keys move and select,
 * Home and End jump to the ends. Returns props to spread on each tab.
 */
export function useTabs(count: number, idPrefix: string) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = useCallback(
    (index: number) => {
      const next = (index + count) % count;
      setActive(next);
      refs.current[next]?.focus();
    },
    [count],
  );

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>) => {
      const keys: Record<string, number> = {
        ArrowRight: active + 1,
        ArrowDown: active + 1,
        ArrowLeft: active - 1,
        ArrowUp: active - 1,
        Home: 0,
        End: count - 1,
      };
      if (event.key in keys) {
        event.preventDefault();
        select(keys[event.key]);
      }
    },
    [active, count, select],
  );

  const tabProps = (index: number) => ({
    ref: (node: HTMLButtonElement | null) => {
      refs.current[index] = node;
    },
    id: `${idPrefix}-tab-${index}`,
    role: "tab" as const,
    type: "button" as const,
    "aria-selected": active === index,
    "aria-controls": `${idPrefix}-panel`,
    tabIndex: active === index ? 0 : -1,
    onClick: () => setActive(index),
    onKeyDown,
  });

  const panelProps = {
    id: `${idPrefix}-panel`,
    role: "tabpanel" as const,
    "aria-labelledby": `${idPrefix}-tab-${active}`,
    tabIndex: 0,
  };

  return { active, tabProps, panelProps };
}
