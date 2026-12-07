import { memo, useEffect, useState, useSyncExternalStore } from 'react';
import type { DemoMeta } from '../data';
import { loadListShot } from '../lib/listShot';
import { readFilmShot, subscribeFilmShot } from '../lib/filmShot';

/* Static, inert miniature for the master list: the demo's painted snapshot
   (see lib/listShot.ts), never its init (it is visible even with motion off).
   The same picture fills the list view's thumbs. */
function ShotImg({ demo }: { demo: DemoMeta }) {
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
  return shot ? <img className="split-thumb-shot" src={shot} alt="" loading="lazy" draggable={false} /> : null;
}

export const SplitThumb = memo(function SplitThumb({ demo }: { demo: DemoMeta }) {
  return (
    <span className="split-thumb">
      <ShotImg demo={demo} />
    </span>
  );
});

/* The active row's thumb: the stage's snapshot of the same demo, scaled to fill
   the thumb. Cheaper and more legible than a second miniature, and it changes
   as the live component does — the row reads as a picture of what's on stage. */
export const FilmThumb = memo(function FilmThumb({ demo }: { demo: DemoMeta }) {
  const shot = useSyncExternalStore(subscribeFilmShot, readFilmShot);
  // until the stage has a snapshot, show the demo's own painted picture
  if (!shot) return <SplitThumb demo={demo} />;
  return (
    <span className="split-thumb is-film">
      <img className="split-thumb-shot" src={shot.svg} width={shot.w} height={shot.h} alt="" draggable={false} />
    </span>
  );
});
