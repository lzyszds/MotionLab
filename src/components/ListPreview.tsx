import { memo, useEffect, useRef, useState } from 'react';
import type { DemoMeta } from '../data';
import { useDemoMount } from '../lib/runtime';

/* =========================================================================
   Inline live preview for the list view. One small stage per row; only rows
   near the viewport mount their demo, so a 60-row list boots a handful of
   components instead of all of them.
   ========================================================================= */
const NEAR_PX = 200;

function inBand(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const scroller = el.closest('.app-scroll');
  const v = scroller ? scroller.getBoundingClientRect() : { top: 0, bottom: window.innerHeight };
  return r.bottom > v.top - NEAR_PX && r.top < v.bottom + NEAR_PX;
}

function useNearViewport(ref: React.RefObject<HTMLElement | null>) {
  const [near, setNear] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    const check = () => setNear(inBand(el));
    const settle = () => {
      clearTimeout(timer);
      timer = window.setTimeout(check, 120);
    };
    check();
    const scroller = el.closest('.app-scroll');
    scroller?.addEventListener('scroll', settle, { passive: true });
    window.addEventListener('resize', settle);
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(settle);
    ro?.observe(el);
    return () => {
      clearTimeout(timer);
      ro?.disconnect();
      scroller?.removeEventListener('scroll', settle);
      window.removeEventListener('resize', settle);
    };
  }, [ref]);
  return near;
}

export const ListPreview = memo(function ListPreview({
  demo,
  onOpenDetail,
}: {
  demo: DemoMeta;
  onOpenDetail: (demo: DemoMeta) => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const active = useNearViewport(stageRef);
  useDemoMount(hostRef, demo, 0, active);

  return (
    <div
      ref={stageRef}
      className={`stage mstage style-${demo.style} mlist-live`}
      // same rule as the grid stage: a plain tap on empty stage space opens it,
      // a press that lands on the widget belongs to the widget
      onClick={(e) => {
        const host = hostRef.current;
        if (host && (e.target === host || e.target === e.currentTarget)) onOpenDetail(demo);
      }}
    >
      <div className="mlist-live-host" ref={hostRef} />
      {!active && <span className="mlist-live-skel" aria-hidden />}
    </div>
  );
});
