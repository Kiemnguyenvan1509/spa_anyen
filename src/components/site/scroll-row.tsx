"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./ui";

/**
 * Dải thẻ trượt ngang: máy tính 4 thẻ / màn hình, tablet 2, điện thoại ~1 thẻ.
 * Có nút mũi tên trái/phải (máy tính không vuốt được), điện thoại vuốt bằng tay.
 */
export function ScrollRow({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = () => {
    const el = ref.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => update());
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth, behavior: "smooth" });

  const arrow = (dir: 1 | -1, enabled: boolean) => (
    <button
      type="button"
      onClick={() => go(dir)}
      disabled={!enabled}
      aria-label={dir === 1 ? `Xem ${label} tiếp theo` : `Xem ${label} trước`}
      className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-primary shadow-sm transition-colors duration-state-change hover:bg-light-primary-container disabled:opacity-35 disabled:cursor-default disabled:hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
    >
      <Icon name={dir === 1 ? "chevron_right" : "chevron_left"} className="text-[24px]" />
    </button>
  );

  return (
    <div>
      <div
        ref={ref}
        onScroll={update}
        role="region"
        aria-label={label}
        className="flex gap-gutter-md lg:gap-gutter-lg overflow-x-auto snap-x snap-mandatory no-scrollbar pb-gutter-sm"
      >
        {Children.map(children, (child) => (
          <div className="shrink-0 snap-start w-[85%] sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-72px)/4)]">{child}</div>
        ))}
      </div>
      {(canPrev || canNext) && (
        <div className="mt-gutter-sm flex items-center justify-end gap-gutter-sm">
          {arrow(-1, canPrev)}
          {arrow(1, canNext)}
        </div>
      )}
    </div>
  );
}
