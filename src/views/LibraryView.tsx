import { memo, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, FileCode2, RotateCw, Sun, Moon, ChevronLeft, ChevronRight } from 'lucide-react';
import { STYLES, countOfStyle, demosOfStyle, searchText, sectionsOfStyle, type DemoMeta, type DemoSection, type StyleKey } from '../data';
import { useDemoMount } from '../lib/runtime';

/* The library has one view: the master-detail stage. */
const VIEW_KEY = 'motionlab.view';

/** A drag longer than this (px) over the stage pages to the demo above/below. */
const SWIPE = 110;

/* Master-detail preview, one demo at a time: the family's demos are a tab row
   across the top (the names only, paged by the arrows, the wheel or a drag), and
   the stage under it shows the picked demo — which also pages by a drag up or
   down (a widget's own buttons never start a page). Type stays at the designed
   size; the ice preview policies (components/preview/icePolicies.ts) give each
   component a roomier root instead of scaling it. */
function SplitPreview({
  demo,
  onPage,
  flash,
  onOpenDetail,
}: {
  demo: DemoMeta;
  /** the picked tab this demo sits at: a page moves one family row either way */
  onPage: (dir: 1 | -1) => void;
  /** whether more waits in a direction (the stage's hover arrows) */
  flash: { prev: boolean; next: boolean };
  onOpenDetail: (demo: DemoMeta) => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [light, setLight] = useState(false);
  const [, rerender] = useState(0);
  // Switching demos unmounts this stage (keyed per demo, see the caller) and
  // reboots only the newly picked one. A replay takes the widget away on the
  // next commit and starts the demo again the one after (see the effect).
  const wipe = useRef(false);
  const replay = () => {
    wipe.current = true;
    rerender((k) => k + 1);
  };
  useDemoMount(hostRef, demo);
  useEffect(() => {
    if (!wipe.current) return;
    wipe.current = false;
    if (hostRef.current) hostRef.current.innerHTML = '';
    rerender((k) => k + 1);
  }, []);

  // A drag over the stage pages up/down. A widget's own press (its buttons,
  // its slider) is its own: only a press on the stage's empty space starts a
  // page, as with the tapping cards. The host is not meant to swallow events,
  // so the listener is on the document and skips every other stage.
  const stageRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; active: boolean } | null>(null);
  const [dragY, setDragY] = useState(0);
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const down = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || !stage.contains(e.target as Node)) return;
      if ((e.target as HTMLElement).closest('button, a, input, textarea, select, [role="button"], [role="slider"], [contenteditable]')) return;
      drag.current = { y: e.clientY, active: false };
    };
    const move = (e: PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      const dy = e.clientY - d.y;
      if (!d.active && Math.abs(dy) > 6) d.active = true;
      if (d.active) setDragY(dy);
    };
    const up = () => {
      const d = drag.current;
      const dy = (d?.active && dragY) || 0;
      drag.current = null;
      setDragY(0);
      if (Math.abs(dy) > SWIPE) onPage(dy < 0 ? 1 : -1);
    };
    const cancel = () => {
      drag.current = null;
      setDragY(0);
    };
    document.addEventListener('pointerdown', down, true);
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
    document.addEventListener('pointercancel', cancel);
    return () => {
      document.removeEventListener('pointerdown', down, true);
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      document.removeEventListener('pointercancel', cancel);
    };
  }, [onPage, dragY]);

  return (
    <div className="split-stage-wrap">
      <div className="split-stage-head">
        <div className="split-stage-title">
          <span className="split-code">{demo.code}</span>
          <div>
            <b>{demo.name}</b>
            <small>{demo.cn}</small>
          </div>
        </div>
        <div className="split-stage-tools">
          <button
            type="button"
            className="btn is-sm"
            onClick={() => onOpenDetail(demo)}
          >
            <FileCode2 size={13} aria-hidden /> 查看代码
          </button>
          <button
            type="button"
            className="stage-th"
            title={light ? '切到暗色舞台' : '切到亮色舞台'}
            aria-label={light ? '切到暗色舞台' : '切到亮色舞台'}
            onClick={() => setLight((v) => !v)}
          >
            {light ? <Moon size={13} aria-hidden /> : <Sun size={13} aria-hidden />}
          </button>
          <button
            type="button"
            className="stage-th"
            title="重播"
            aria-label="重播动效"
            onClick={replay}
          >
            <RotateCw size={13} aria-hidden />
          </button>
        </div>
      </div>
      {/* the demo is started once per host: a new light changes the stage's
          tokens, and the widget's own CSS reads them as it paints */}
      <div
        ref={stageRef}
        className={`stage split-stage style-${demo.style}${light ? ' is-light' : ''}${dragY ? ' is-dragging' : ''}`}
      >
        {/* the widget follows a drag a little, up to its page's distance */}
        <div
          className="split-stage-pane"
          style={dragY ? { transform: `translateY(${Math.max(-40, Math.min(40, dragY * 0.35))}px)` } : undefined}
        >
          {/* no children: the start writes the demo's markup (see runtime) */}
          <div className="ml-card-host" ref={hostRef} />
        </div>
        {/* hover paging: the tab row's arrows over the stage's sides, so a
            demo can be stepped through without going back up to the row */}
        <button type="button" className="split-stage-page is-prev" tabIndex={-1} disabled={!flash.prev} aria-label="上一个" onClick={() => onPage(-1)}>
          <ChevronLeft size={16} aria-hidden />
        </button>
        <button type="button" className="split-stage-page is-next" tabIndex={-1} disabled={!flash.next} aria-label="下一个" onClick={() => onPage(1)}>
          <ChevronRight size={16} aria-hidden />
        </button>
      </div>
    </div>
  );
}

/* Split view tab row. The tabs are the demo names only; a family wider than
   the content area pages by one tab at a time — with the arrow buttons on
   either side, the mouse wheel (which would otherwise scroll the page under
   the row), or a drag. The picked tab is kept in view as the stage changes. */
function SplitTabs({
  list,
  activeSlug,
  onPick,
  edges,
  onEdges,
  pagerRef,
}: {
  list: DemoMeta[];
  activeSlug: string;
  onPick: (slug: string) => void;
  edges: { start: boolean; more: boolean };
  onEdges: (edges: { start: boolean; more: boolean }) => void;
  /** the stage's arrows page the same way as this row's own */
  pagerRef: React.RefObject<((dir: 1 | -1) => void) | null>;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean; id: number } | null>(null);
  const dragged = useRef(false);

  // one tab's step (its width and the row's gap), read off the row itself
  const step = () => {
    const row = rowRef.current;
    const tab = row?.querySelector<HTMLElement>('.split-tab');
    return tab ? tab.offsetWidth + 4 : 160;
  };
  const page = (dir: 1 | -1) => {
    const row = rowRef.current;
    if (!row) return;
    const n = Math.max(1, Math.floor(row.clientWidth / step()) - 1);
    row.scrollBy({ left: dir * n * step(), behavior: 'smooth' });
  };

  // the listeners bind the newest callbacks without re-subscribing per render
  const latest = useRef({ onEdges, page });
  useEffect(() => {
    latest.current = { onEdges, page };
  });
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const sync = () => {
      const start = row.scrollLeft > 1;
      const more = row.scrollLeft + row.clientWidth < row.scrollWidth - 1;
      latest.current.onEdges({ start, more });
    };
    row.querySelector<HTMLElement>('[aria-current="true"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    sync();
    row.addEventListener('scroll', sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(row);
    return () => {
      row.removeEventListener('scroll', sync);
      ro.disconnect();
    };
  }, [activeSlug, list]);

  useEffect(() => {
    pagerRef.current = page;
  });

  // the wheel pages the row, on a trackpad's sideways swipe as on a mouse
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const onWheel = (e: WheelEvent) => {
      if (row.scrollWidth <= row.clientWidth) return;
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (!d) return;
      const atStart = row.scrollLeft <= 0 && d < 0;
      const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 1 && d > 0;
      if (atStart || atEnd) return;
      e.preventDefault();
      row.scrollLeft += e.deltaMode === 1 ? d * 16 : d;
    };
    row.addEventListener('wheel', onWheel, { passive: false });
    return () => row.removeEventListener('wheel', onWheel);
  }, []);

  return (
    <div className="split-tabs-wrap">
      <button
        type="button"
        className="split-tabs-page is-prev"
        tabIndex={-1}
        disabled={!edges.start}
        onClick={() => page(-1)}
      >
        <ChevronLeft size={15} aria-hidden />
      </button>
      <div
        ref={rowRef}
        className="split-tabs"
        role="tablist"
        aria-label="动效列表"
        onPointerDown={(e) => {
          const row = rowRef.current;
          if (e.pointerType === 'touch' || !row || row.scrollWidth <= row.clientWidth) return;
          // a capture takes the release (and so the click) from the tab under
          // the pointer: the row only takes it once the drag has moved
          drag.current = { x: e.clientX, left: row.scrollLeft, moved: false, id: e.pointerId };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          const row = rowRef.current;
          if (!d || !row) return;
          const dx = e.clientX - d.x;
          if (!d.moved && Math.abs(dx) > 3) {
            d.moved = true;
            row.setPointerCapture(d.id);
          }
          if (d.moved) row.scrollLeft = d.left - dx;
        }}
        onPointerUp={(e) => {
          const d = drag.current;
          dragged.current = !!d?.moved;
          drag.current = null;
          if (d?.moved) rowRef.current?.releasePointerCapture(e.pointerId);
        }}
        onPointerCancel={() => {
          dragged.current = !!drag.current?.moved;
          drag.current = null;
        }}
        // a drag that ends on a tab must not also pick that tab
        onClickCapture={(e) => {
          if (dragged.current) {
            e.stopPropagation();
            dragged.current = false;
          }
        }}
      >
        {list.map((demo) => {
          const active = activeSlug === demo.slug;
          return (
            <button
              key={demo.slug}
              type="button"
              role="tab"
              className="split-tab"
              data-slug={demo.slug}
              aria-selected={active}
              aria-current={active}
              tabIndex={active ? 0 : -1}
              onClick={() => onPick(demo.slug)}
              aria-label={`${demo.code} ${demo.cn}`}
              title={`${demo.code} · ${demo.name}`}
            >
              <span className="split-tab-code">{demo.code}</span>
              {demo.cn}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        className="split-tabs-page is-next"
        tabIndex={-1}
        disabled={!edges.more}
        onClick={() => page(1)}
      >
        <ChevronRight size={15} aria-hidden />
      </button>
    </div>
  );
}

/* Search child: owns the query and the tools header, so a keystroke only
   re-renders the input first; the deferred value lands here, and the list
   renders from it. Memoized on everything it renders, so a stale deferred
   render would be skipped once it settles. */
const LibraryResults = memo(function LibraryResults({
  query,
  onQuery,
  styleLabel,
  styleDesc,
  demos,
  total,
  sectionMeta,
  onOpenDetail,
}: {
  query: string;
  onQuery: (q: string) => void;
  styleLabel: string;
  styleDesc: string;
  demos: DemoMeta[];
  total: number;
  sectionMeta: DemoSection | null;
  onOpenDetail: (demo: DemoMeta) => void;
}) {
  // the input renders every keystroke; the (heavier) list re-render trails it.
  // the deferred query is paired with the family list it was made for
  const deferredQuery = useDeferredValue(query);
  const results = useMemo(() => ({ q: deferredQuery, demos }), [deferredQuery, demos]);
  // a stale result set (previous query still rendering) is not "no results yet"
  const pending = query !== deferredQuery;
  const [splitSlug, setSplitSlug] = useState<string | null>(null);
  // keep the last picked demo while it is still in the list; else the first one
  const splitDemo = useMemo<DemoMeta | null>(() => {
    const found = splitSlug ? demos.find((d) => d.slug === splitSlug) : undefined;
    return found ?? demos[0] ?? null;
  }, [demos, splitSlug]);
  const toolsRef = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);

  // the tools row frosts once it pins under the topbar
  useEffect(() => {
    const el = toolsRef.current;
    const scroller = el?.closest<HTMLElement>('.app-scroll');
    if (!el || !scroller) return;
    let raf = 0;
    const check = () => {
      raf = 0;
      const rootTop = scroller.getBoundingClientRect().top;
      setStuck(el.getBoundingClientRect().top < rootTop);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const list = useMemo(() => {
    let base = results.demos;
    if (sectionMeta) {
      const slugs = new Set(sectionMeta.slugs);
      base = base.filter((d) => slugs.has(d.slug));
    }
    const q = results.q.trim().toLowerCase();
    if (!q) return base;
    // every whitespace-separated token must appear, in any order
    const tokens = q.split(/\s+/);
    return base.filter((d) => {
      const hay = searchText(d);
      return tokens.every((t) => hay.includes(t));
    });
  }, [results, sectionMeta]);

  // The stage's paging: the picked demo steps through the list, the tab row's
  // arrows page the same way, and both directions report whether anything
  // waits there (the buttons on the stage hover follow the row's edges).
  const [edges, setEdges] = useState({ start: false, more: false });
  const pagerRef = useRef<((dir: 1 | -1) => void) | null>(null);
  const pick = useCallback(
    (dir: 1 | -1) => {
      const at = list.findIndex((d) => d.slug === splitDemo?.slug);
      const next = at < 0 ? 0 : at + dir;
      if (next < 0 || next >= list.length) return false;
      setSplitSlug(list[next].slug);
      return true;
    },
    [list, splitDemo],
  );
  // both ways page the same row: the stage's steps the demo on, the row's
  // arrows scroll by a screenful
  const page = useCallback(
    (dir: 1 | -1) => {
      pagerRef.current?.(dir);
      pick(dir);
    },
    [pick],
  );
  // the stage's arrows are about the picked demo, which the tab row is kept
  // scrolled to: they are usable whenever the list has one either side
  const at = list.findIndex((d) => d.slug === splitDemo?.slug);
  const canPage = { prev: at > 0, next: at >= 0 && at < list.length - 1 };

  return (
    <>
      <header className={`library-head${stuck ? ' is-stuck' : ''}`}>
        <div className="library-title">
          <h1>{sectionMeta ? sectionMeta.name : '全部微动效'}</h1>
          <p>{sectionMeta?.desc ?? styleDesc}</p>
        </div>
        <div ref={toolsRef} className={`library-tools${stuck ? ' is-stuck' : ''}`}>
          <label className="search-field">
            <Search size={15} aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="搜索名称 / 编号 / 标签…"
              aria-label="搜索动效"
            />
            {query && (
              <button type="button" className="search-clear" onClick={() => onQuery('')} aria-label="清空搜索">
                <X size={14} aria-hidden />
              </button>
            )}
            <span className="search-kbd" aria-hidden>
              <kbd>⌘K</kbd>
            </span>
          </label>

        </div>
      </header>

      <div className="library-stats">
        <span className="chip mono" aria-busy={pending || undefined}>
          {list.length} / {sectionMeta?.count ?? total}
        </span>
        <span className="library-hint">顶部或上下拖拽切换组件 · 舞台右侧切换明暗与重播</span>
      </div>

      {total === 0 ? (
        <div className="empty-state">
          <p>「{styleLabel}」风格还没有组件</p>
          <small>新组件会按类型分别设计，新增到该风格后出现在这里。</small>
        </div>
      ) : list.length === 0 && !pending ? (
        <div className="empty-state">
          <p>没有匹配「{query}」的动效</p>
          <button type="button" className="btn is-sm" onClick={() => onQuery('')}>
            清空搜索
          </button>
        </div>
      ) : (
        <div className="split-layout">
          <SplitTabs list={list} activeSlug={splitDemo?.slug ?? ''} onPick={setSplitSlug} edges={edges} onEdges={setEdges} pagerRef={pagerRef} />
          {/* One stage, keyed per demo: switching unmounts the old demo (its
              cleanup clears the host) and boots only the newly picked one. */}
          {splitDemo && (
            <div key={splitDemo.slug} style={{ display: 'contents' }}>
              <SplitPreview
                demo={splitDemo}
                flash={canPage}
                onPage={page}
                onOpenDetail={onOpenDetail}
              />
            </div>
          )}
        </div>
      )}
    </>
  );
});

interface Props {
  style: StyleKey;
  section: string | null;
  onOpenDetail: (demo: DemoMeta) => void;
}

export function LibraryView({ style, section, onOpenDetail }: Props) {
  const [query, setQuery] = useState('');

  // a store from before the single view still names a view: it is cleared
  useEffect(() => {
    try {
      localStorage.removeItem(VIEW_KEY);
    } catch {
      /* noop */
    }
  }, []);

  const demos = useMemo(() => demosOfStyle(style), [style]);
  const total = countOfStyle(style);
  const sectionMeta = useMemo(() => sectionsOfStyle(style).find((s) => s.key === section) ?? null, [style, section]);

  return (
    <div className="library">
      {/* keyed by family so a pending query, an empty search box or a picked
          split demo never carries over to the other family */}
      <LibraryResults
        key={style}
        query={query}
        onQuery={setQuery}
        styleLabel={STYLES[style].label}
        styleDesc={STYLES[style].desc}
        demos={demos}
        total={total}
        sectionMeta={sectionMeta}
        onOpenDetail={onOpenDetail}
      />
    </div>
  );
}
