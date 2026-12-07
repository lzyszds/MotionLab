import { memo, useEffect, useRef, useState } from 'react';
import { Check, Download, FileCode2, RotateCw, Sparkles, Sun, Moon, Plus, Maximize2 } from 'lucide-react';
import type { Demo } from '../data';
import { useDemoMount, replayDemo } from '../lib/runtime';
import { demoToMarkdown } from '../lib/exporters';
import { downloadFile } from '../lib/clipboard';
import { useToast } from './hooks';

interface Props {
  demo: Demo;
  selected: boolean;
  onToggleSelect: (slug: string) => void;
  onOpenDetail: (demo: Demo) => void;
  onAddToStudio: (demo: Demo) => void;
  /** position in the grid — drives the staggered entrance */
  index?: number;
  /** key of the current view; a change replays the entrance */
  viewKey?: number;
}

/* Pointer-following light: the card edge and the stage floor. Skipped over the
   widget itself, so demos that read --mx/--my (ice) keep their own values.
   Rects are measured on enter, on resize and on a mid-hover scroll; each move
   is then arithmetic plus one rAF carrying the latest position. Position is a
   ref, not state, so moving never re-renders the card. */
const NO_STOP = () => {};
function useGlow(ref: React.RefObject<HTMLElement | null>) {
  const raf = useRef(0);
  const geo = useRef<{ stage: HTMLElement | null; cardRect: DOMRect; stageRect: DOMRect | null } | null>(null);
  const ptr = useRef({ x: 0, y: 0, edge: false, overWidget: false });
  const stop = useRef<() => void>(NO_STOP);

  const enter = (card: HTMLElement) => {
    const stage = card.querySelector<HTMLElement>('.ml-card-stage');
    const measure = () => {
      geo.current = { stage, cardRect: card.getBoundingClientRect(), stageRect: stage?.getBoundingClientRect() ?? null };
    };
    measure();
    const leave = () => {
      stop.current();
      stop.current = NO_STOP;
    };
    // Bound to window, not just React's onPointerLeave: remounting a demo swaps
    // the node under the pointer (an inner pointerleave looks like leaving).
    const onOver = (e: PointerEvent) => {
      if (!card.contains(e.target as Node)) leave();
      else if (raf.current === 0) measure(); // e.g. re-entering over the fresh node
    };
    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) leave(); // pointer left the window
    };
    // live only while the pointer is inside this card
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    ro?.observe(card);
    window.addEventListener('scroll', measure, { passive: true, capture: true });
    window.addEventListener('pointerover', onOver, { passive: true, capture: true });
    window.addEventListener('pointerout', onOut, { passive: true, capture: true });
    window.addEventListener('blur', leave);
    return () => {
      ro?.disconnect();
      window.removeEventListener('scroll', measure, { capture: true });
      window.removeEventListener('pointerover', onOver, { capture: true });
      window.removeEventListener('pointerout', onOut, { capture: true });
      window.removeEventListener('blur', leave);
      cancelAnimationFrame(raf.current);
      raf.current = 0;
      geo.current = null;
      card.style.setProperty('--cx', '-100px');
      card.style.setProperty('--cy', '-100px');
      stage?.style.removeProperty('--mx');
      stage?.style.removeProperty('--my');
    };
  };

  const flush = () => {
    raf.current = 0;
    const g = geo.current;
    if (!g) return;
    const { x, y, edge, overWidget } = ptr.current;
    // over the widget: hold the floor light, like the previous behaviour
    if (!overWidget && g.stage) {
      const r = g.stageRect!;
      g.stage.style.setProperty('--mx', `${x - r.left}px`);
      g.stage.style.setProperty('--my', `${y - r.top}px`);
    }
    if (edge) {
      const card = ref.current;
      if (!card) return;
      card.style.setProperty('--cx', `${x - g.cardRect.left}px`);
      card.style.setProperty('--cy', `${y - g.cardRect.top}px`);
    }
  };

  useEffect(() => () => stop.current(), []);

  // pointerenter starts the tracking, pointermove feeds it; leaving ends it (enter())
  return (e: React.PointerEvent<HTMLElement>) => {
    const card = ref.current;
    if (e.pointerType === 'touch' || !card) return;
    if (stop.current === NO_STOP) stop.current = enter(card);
    const t = e.target as Element;
    ptr.current = { x: e.clientX, y: e.clientY, edge: !!t.closest('.ml-stage-bg'), overWidget: !!t.closest('.ml-card-host') };
    if (!raf.current) raf.current = requestAnimationFrame(flush);
  };
}

/* =========================================================================
   Demos mount eagerly (as they always did) and are cleared again once their
   card is more than a screen away. Mounting eagerly is deliberate: a mount
   gated on an observer never lands on the first paint (the observer has not
   run yet) nor on a card React 19 prewarms, while an eager mount survives
   prewarming and can be cleared right after. The far band arrives as a class
   on the card (`is-far`, for CSS); the state below is one update per frame.
   ========================================================================= */
const nearCards = new Set<Element>();
const farCards = new Set<Element>();
let bands: IntersectionObserver[] | null = null;
let bandFlush = 0;
const bandPosts = new Set<() => void>();
function flushBands() {
  if (bandFlush) return;
  bandFlush = requestAnimationFrame(() => {
    bandFlush = 0;
    for (const post of bandPosts) post();
  });
}
function observeBands(el: Element, post: () => void) {
  if (typeof IntersectionObserver === 'undefined') return () => {};
  bands ??= [
    new IntersectionObserver((es) => {
      for (const e of es) {
        if (e.isIntersecting) nearCards.add(e.target);
        else nearCards.delete(e.target);
      }
      flushBands();
    }, { rootMargin: '240px 0px' }),
    new IntersectionObserver((es) => {
      for (const e of es) {
        if (e.isIntersecting) farCards.delete(e.target);
        else farCards.add(e.target);
      }
      flushBands();
    }, { rootMargin: '200% 0px' }),
  ];
  for (const io of bands) io.observe(el);
  bandPosts.add(post);
  return () => {
    for (const io of bands ?? []) io.unobserve(el);
    nearCards.delete(el);
    farCards.delete(el);
    bandPosts.delete(post);
  };
}

/* `active` = the card's demo should stay mounted (the card is not far away). */
function useProximity(ref: React.RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const post = () => setActive(!farCards.has(el));
    return observeBands(el, post);
  }, [ref]);
  return active;
}

function useDelayedFlag(key: unknown) {
  const [state, setState] = useState({ key, on: false });
  if (state.key !== key) setState({ key, on: false });
  const on = state.key === key && state.on;
  useEffect(() => {
    let b = 0;
    const a = requestAnimationFrame(() => {
      b = requestAnimationFrame(() => setState((s) => ({ ...s, on: true })));
    });
    return () => {
      cancelAnimationFrame(a);
      if (b) cancelAnimationFrame(b);
    };
  }, [key]);
  return on;
}

export const MotionCard = memo(function MotionCard({
  demo,
  selected,
  onToggleSelect,
  onOpenDetail,
  onAddToStudio,
  index = 0,
  viewKey,
}: Props) {
  const cardRef = useRef<HTMLElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  // far cards drop their demo (and are skipped by CSS) until they scroll back
  const active = useProximity(hostRef);
  const [light, setLight] = useState(false);
  // Remembers where/what the gesture started on, so operating an inner widget
  // (slider, fader, draggable card) never opens the detail sheet by accident.
  const pd = useRef({ x: 0, y: 0, t: 0, onWidget: false });
  // remount key forces a fresh DOM + init() so theme switches start clean
  const [mountKey, setMountKey] = useState(0);
  const toast = useToast();
  useDemoMount(hostRef, demo, mountKey, active);

  // Entrance runs once per view switch: two frames to let the browser paint
  // the hidden state, then the CSS animation takes over.
  const isIn = useDelayedFlag(viewKey);

  const glow = useGlow(cardRef);
  const far = !active;

  return (
    <article
      ref={cardRef}
      className={`ml-card${selected ? ' is-selected' : ''}${isIn ? ' is-in' : ''}`}
      data-demo-card
      data-slug={demo.slug}
      style={{ '--i': Math.min(index, 12) } as React.CSSProperties}
      onPointerEnter={glow}
      onPointerMove={glow}
      onPointerLeave={glow}
    >
      <div
        className={`stage mstage ml-card-stage ml-stage-bg style-${demo.style}${light ? ' is-light' : ''}`}
        onClick={(e) => {
          // Operating an inner widget must never open the sheet.
          if (pd.current.onWidget) return;
          // Only a deliberate, still, quick tap on the stage background opens it.
          const moved = Math.abs(e.clientX - pd.current.x) + Math.abs(e.clientY - pd.current.y);
          const held = Date.now() - pd.current.t;
          if (moved > 6 || held > 350) return; // drag or long press, not a tap
          onOpenDetail(demo);
        }}
        onPointerDown={(e) => {
          pd.current.x = e.clientX;
          pd.current.y = e.clientY;
          pd.current.t = Date.now();
          // Anything inside the demo host belongs to the widget — sliders,
          // faders and draggables are plain divs with no ARIA role, so DOM
          // semantics alone can't tell them apart. Operating the component
          // must never open the detail sheet. Only the host's own empty
          // padding counts as "stage background" and may open it; the explicit
          // "体验" affordance and the detail button are the sure ways in.
          const el = e.target as HTMLElement;
          const host = hostRef.current;
          pd.current.onWidget = !!host && host.contains(el) && el !== host;
        }}
      >
        <span className="ml-card-num">
          {demo.code}
          <em className="badge badge-pack">{demo.packLabel}</em>
        </span>
        <button
          type="button"
          className="stage-hint"
          aria-label={`打开 ${demo.name} 体验与代码`}
          onClick={(e) => {
            e.stopPropagation();
            onOpenDetail(demo);
          }}
        >
          <Maximize2 size={11} aria-hidden /> 体验
        </button>
        {/* tools must not open the detail sheet */}
        <div className="ml-card-stage-tools" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="stage-th"
            title={light ? '切到暗色舞台' : '切到亮色舞台'}
            aria-label={light ? '切到暗色舞台' : '切到亮色舞台'}
            onClick={() => {
              setLight((v) => !v);
              setMountKey((k) => k + 1);
            }}
          >
            {light ? <Moon size={12} aria-hidden /> : <Sun size={12} aria-hidden />}
          </button>
          <button
            type="button"
            className="stage-th"
            title="重播"
            aria-label="重播动效"
            // mounted demos only replay (a far card without a demo is left alone)
            onClick={() => replayDemo(active ? hostRef.current : null, demo)}
          >
            <RotateCw size={12} aria-hidden />
          </button>
        </div>
        {/* placeholder while scrolled far away and the demo is unmounted */}
        {far && <div className="ml-card-skel" aria-hidden="true" />}
        <div className="ml-card-host" ref={hostRef} />
      </div>

      <div className="ml-card-body">
        <div className="ml-card-titles">
          <b>{demo.name}</b>
          <span>{demo.cn}</span>
        </div>
        <div className="ml-card-meta">
          <span className="chip mono">{demo.sectionLabel}</span>
          {demo.tags.slice(0, 2).map((t) => (
            <span key={t} className="chip mono is-quiet">
              #{t}
            </span>
          ))}
        </div>
        <div className="ml-card-actions">
          <button
            type="button"
            className={`ml-card-select${selected ? ' is-on' : ''}`}
            onClick={() => onToggleSelect(demo.slug)}
            aria-pressed={selected}
          >
            {selected ? <Check size={13} aria-hidden /> : <Plus size={13} aria-hidden />}
            {selected ? '已选' : '选择'}
          </button>
          <button type="button" className="ml-card-icon-btn" title="查看 & 导出" aria-label="查看详情与导出" onClick={() => onOpenDetail(demo)}>
            <FileCode2 size={14} aria-hidden />
          </button>
          <button
            type="button"
            className="ml-card-icon-btn"
            title="加入 Studio"
            aria-label="加入工作台"
            onClick={() => onAddToStudio(demo)}
          >
            <Sparkles size={14} aria-hidden />
          </button>
          <button
            type="button"
            className="ml-card-icon-btn"
            title="下载 Markdown"
            aria-label="下载 Markdown"
            onClick={() => {
              downloadFile(`${demo.slug}.md`, demoToMarkdown(demo), 'text/markdown;charset=utf-8');
              toast(`已下载 ${demo.slug}.md`);
            }}
          >
            <Download size={14} aria-hidden />
          </button>
        </div>
      </div>
    </article>
  );
});
