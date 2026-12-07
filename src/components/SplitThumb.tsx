import { memo, useEffect, useRef } from 'react';
import type { DemoMeta } from '../data';
import { staticDemo } from '../lib/runtime';

/* Static, inert miniature for the master list: markup + CSS only, never init.
   Scaled with a transform so the component keeps its designed proportions. */
export const SplitThumb = memo(function SplitThumb({ demo }: { demo: DemoMeta }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    staticDemo(host, demo);
    return () => {
      host.innerHTML = '';
    };
  }, [demo]);
  return <span className="split-thumb" ref={ref} aria-hidden="true" />;
});
