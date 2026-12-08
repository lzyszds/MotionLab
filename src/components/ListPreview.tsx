import { createElement, memo, useEffect, useRef, useState } from 'react';
import type { DemoMeta } from '../data';
import { useDemoMount, hostProps } from '../lib/runtime';
import type { HostMarkup } from '../lib/runtime';
import { loadListShot } from '../lib/listShot';

/* Only the row in the scroller's reading band runs its demo; the rest show
   snapshots, so a 60-row list boots one component instead of a dozen. */
const liveRow: { slug: string | null; listeners: Set<() => void> } = { slug: null, listeners: new Set() };
function setLiveRow(slug: string | null) {
  if (liveRow.slug === slug) return;
  liveRow.slug = slug;
  for (const fn of liveRow.listeners) fn();
}
function useIsLiveRow(ref: React.RefObject<HTMLElement | null>, slug: string) {
  const [live, setLive] = useState(false);
  useEffect(() => {
    const fn = () => setLive(liveRow.slug === slug);
    liveRow.listeners.add(fn);
    const el = ref.current;
    const io =
      el && typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              for (const e of entries) if (e.isIntersecting && liveRow.slug !== slug) setLiveRow(slug);
            },
            { root: el.closest('.app-scroll'), rootMargin: '-15% 0px -60% 0px' },
          )
        : null;
    if (el) io?.observe(el);
    fn();
    return () => {
      liveRow.listeners.delete(fn);
      io?.disconnect();
    };
  }, [ref, slug]);
  return live;
}

/** Whether a row's demo may be mounted: the page was reached by a reload (a
    few thumb-sized hosts written during the first layout kept a stale size),
    and no more than a band's worth of rows boot at once. */
const RELOADED = (): boolean => {
  try {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    return !!nav && nav.type === 'reload';
  } catch {
    return false;
  }
};
const liveBudget = { used: 0, max: RELOADED() ? 6 : 16 };
/** Claims a slot to run a demo; null when the budget is spent. */
function claimLive(): (() => void) | null {
  if (liveBudget.used >= liveBudget.max) return null;
  liveBudget.used++;
  let done = false;
  return () => {
    if (!done) {
      done = true;
      liveBudget.used--;
    }
  };
}
/** Whether a row may (ever) run its demo: rows past the budget keep their
    snapshot, so a list never boots more than a band of widgets. */
function useLiveAllowed(near: boolean) {
  const [spent, setSpent] = useState(false);
  useEffect(() => {
    if (!near || spent) return;
    const release = claimLive();
    if (release) return release;
    // only a spent budget lands here; reading it inline races other rows
    queueMicrotask(() => setSpent(true));
  }, [near, spent]);
  return !spent;
}

export function Markup({ markup }: { markup: HostMarkup }) {
  return createElement(markup.tag, hostProps(markup));
}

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

  // the row's snapshot, for the frames before its demo lands
  const [shot, setShot] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    void loadListShot(demo).then((s) => {
      if (alive && s) setShot(s.svg);
    });
    return () => {
      alive = false;
    };
  }, [demo]);
  const near = useNearViewport(stageRef);
  const live = useIsLiveRow(stageRef, demo.slug);
  const allowed = useLiveAllowed(near);
  // A row near the viewport shows its widget designed-size and shrunk to fit
  // (see runtime); one further away keeps its snapshot. A mounted demo stays
  // while the row scrolls away (a hidden one costs nothing) up to the budget,
  // so scrolling back and forth never re-arranges the list.
  const armed = near || live;
  const mount = armed && allowed;
  const markup = useDemoMount(hostRef, demo, mount, stageRef);
  return (
    <div
      ref={stageRef}
      className={`stage mstage style-${demo.style} mlist-live${live ? ' is-live' : ''}`}
      // same rule as the grid stage: a plain tap on empty stage space opens it,
      // a press that lands on the widget belongs to the widget
      onClick={(e) => {
        const host = hostRef.current;
        if (host && (e.target === host || e.target === e.currentTarget)) onOpenDetail(demo);
      }}
    >
      <div className="mlist-live-host" ref={hostRef}>
        {markup && <Markup markup={markup} />}
      </div>
      {/* under the host, so a re-render never flashes the stage empty */}
      {!markup && (shot ? <img className="mlist-shot" src={shot} alt="" draggable={false} /> : null)}
      {!mount && <span className="mlist-live-skel" aria-hidden />}
    </div>
  );
});
