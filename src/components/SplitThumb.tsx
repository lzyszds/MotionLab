import { memo, useEffect, useRef, useSyncExternalStore } from 'react';
import type { DemoMeta } from '../data';
import { MINI_W, staticDemo } from '../lib/runtime';
import { readFilmShot, subscribeFilmShot } from '../lib/filmShot';

/* Static, inert miniature for the master list: markup + CSS only, never init
   (it is visible even with motion off). The demo is rendered at its designed
   size and scaled down, so the thumb keeps the component's real proportions
   rather than a crop of a fixed design. */
function useStaticMini(demo: DemoMeta) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const cleanups: (() => void)[] = [];
    void staticDemo(host, demo).then((box) => {
      // the shrink factor follows the thumb's width, so the component is
      // rendered at its design size and scaled down, not relayed out narrow
      if (!box) return;
      const fit = () => {
        if (!host.isConnected || host.firstElementChild !== box) return;
        box.style.transform = `scale(${(host.clientWidth / MINI_W).toFixed(4)})`;
      };
      fit();
      // observe the thumb, not the box (whose size the scale follows)
      const ro = new ResizeObserver(fit);
      ro.observe(host);
      cleanups.push(() => ro.disconnect());
    });
    return () => {
      for (const fn of cleanups) fn();
      host.innerHTML = '';
    };
  }, [demo]);
  return ref;
}

export const SplitThumb = memo(function SplitThumb({ demo }: { demo: DemoMeta }) {
  const ref = useStaticMini(demo);
  return <span className="split-thumb" ref={ref} aria-hidden="true" />;
});

/* The active row's thumb: the stage's snapshot of the same demo, scaled to fill
   the thumb. Cheaper and more legible than a second miniature, and it changes
   as the live component does — the row reads as a picture of what's on stage. */
export const FilmThumb = memo(function FilmThumb({ demo }: { demo: DemoMeta }) {
  const shot = useSyncExternalStore(subscribeFilmShot, readFilmShot);
  // until the stage has a snapshot, show the same static miniature as any row
  const ref = useStaticMini(demo);
  if (!shot) return <span className="split-thumb" ref={ref} aria-hidden="true" />;
  return (
    <span className="split-thumb is-film" aria-hidden="true">
      <img className="split-thumb-shot" src={shot.svg} width={shot.w} height={shot.h} alt="" draggable={false} />
    </span>
  );
});
