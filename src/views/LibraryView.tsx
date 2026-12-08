import { createElement, memo, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, CheckSquare, Download, Package, LayoutGrid, List, Rows3, Check, Plus, FileCode2, Sparkles, RotateCw, Sun, Moon } from 'lucide-react';
import { STYLES, countOfStyle, demosOfStyle, searchText, sectionsOfStyle, type DemoMeta, type DemoSection, type StyleKey } from '../data';
import { MotionCard } from '../components/MotionCard';
import { ListPreview } from '../components/ListPreview';
import { FilmThumb, SplitThumb } from '../components/SplitThumb';
import { captureFilmShot } from '../lib/filmShot';
import { Segmented } from '../components/ui';
import { collectionToMarkdown, demoToMarkdown } from '../lib/exporters';
import { downloadFile } from '../lib/clipboard';
import { useToast } from '../components/hooks';
import { useDemoMount, ensureDemo, hostProps } from '../lib/runtime';

type ViewMode = 'grid' | 'list' | 'split';
const VIEW_KEY = 'motionlab.view';
const COLS_KEY = 'motionlab.gridCols';
const GRID_COLS = [2, 3, 4, 5] as const;
type GridCols = (typeof GRID_COLS)[number];

function readView(): ViewMode {
  try {
    const v = localStorage.getItem(VIEW_KEY);
    if (v === 'list' || v === 'split') return v;
  } catch {
    /* noop */
  }
  return 'grid';
}

function readCols(): GridCols {
  try {
    const n = Number(localStorage.getItem(COLS_KEY));
    if ((GRID_COLS as readonly number[]).includes(n)) return n as GridCols;
  } catch {
    /* noop */
  }
  return 4;
}

/* Master-detail preview: the selected demo on a large stage, its own light /
   replay controls, and a compact picking list on the left. Type stays at the
   designed size; the ice preview policies (components/preview/icePolicies.ts)
   give each component a roomier root instead of scaling it. */
function SplitPreview({
  demo,
  onOpenDetail,
}: {
  demo: DemoMeta;
  onOpenDetail: (demo: DemoMeta) => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [light, setLight] = useState(false);
  const [run, setRun] = useState(0);
  const replay = () => setRun((k) => k + 1);
  const markup = useDemoMount(hostRef, demo);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    // the active row's thumb shows a snapshot of exactly this box; the demo
    // settles a frame or two after its init runs
    let timer = 0;
    const snap = () => {
      const root = host.querySelector<HTMLElement>('[data-demo-root]');
      const stage = host.closest<HTMLElement>('.split-stage');
      if (!root || !stage) return false;
      return captureFilmShot(root, stage, demo);
    };
    const schedule = () => {
      clearTimeout(timer);
      timer = window.setTimeout(snap, 120);
    };
    const raf = requestAnimationFrame(() => requestAnimationFrame(schedule));
    const ro = new ResizeObserver(schedule);
    ro.observe(host);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      ro.disconnect();
    };
  }, [demo, run]);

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
            onClick={() => {
              setLight((v) => !v);
              replay();
            }}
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
      {/* No key on the host: the theme switch remounts the host, the replay is
          a new start in the same root (see runtime). A keyed host would hand
          React a node an init had rewritten in place. */}
      <div className={`stage mstage split-stage style-${demo.style}${light ? ' is-light' : ''}`}>
        <div className="ml-card-host" ref={hostRef}>
          {markup && createElement(markup.tag, hostProps(markup))}
        </div>
      </div>
    </div>
  );
}

/* Split view master list. Rows are native (metadata + a static miniature
   each); only the stage beside them mounts a live demo, so a family switch
   never boots every component at once. */
function SplitBody({
  list,
  activeSlug,
  onPick,
  selected,
  onToggleSelect,
  onOpenDetail,
}: {
  list: DemoMeta[];
  activeSlug: string;
  onPick: (slug: string) => void;
  selected: string[];
  onToggleSelect: (slug: string) => void;
  onOpenDetail: (demo: DemoMeta) => void;
}) {
  const splitListRef = useRef<HTMLDivElement>(null);
  // tracks the active row in the master list, like the sidebar glider
  useEffect(() => {
    const list = splitListRef.current;
    const glider = list?.querySelector<HTMLElement>('.split-glider');
    if (!list || !glider) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const item = list.querySelector<HTMLElement>(`[data-slug="${CSS.escape(activeSlug)}"]`);
      if (!item || item.offsetParent === null) {
        glider.style.setProperty('--g-vis', '0');
        return;
      }
      glider.style.setProperty('--g-top', `${item.offsetTop}px`);
      glider.style.setProperty('--g-h', `${item.offsetHeight}px`);
      glider.style.setProperty('--g-vis', '1');
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    list.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    // the glider's own spring re-renders nothing, so only layout changes re-measure
    const ro = new ResizeObserver(schedule);
    ro.observe(list);
    return () => {
      cancelAnimationFrame(raf);
      list.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      ro.disconnect();
    };
  }, [activeSlug]);

  return (
    <div className="split-list" role="list" aria-label="动效列表" ref={splitListRef}>
      <span className="split-glider" aria-hidden />
      {list.map((demo) => {
        const active = activeSlug === demo.slug;
        const isSel = selected.includes(demo.slug);
        return (
          <div
            key={demo.slug}
            role="listitem"
            className={`split-item${active ? ' is-active' : ''}${isSel ? ' is-selected' : ''}`}
            data-slug={demo.slug}
          >
            <button
              type="button"
              className="split-item-main"
              onClick={() => onPick(demo.slug)}
              aria-current={active}
            >
              {active ? <FilmThumb demo={demo} /> : <SplitThumb demo={demo} />}
              <span className="split-item-num">{demo.num}</span>
              <span className="split-item-text">
                <b>{demo.cn}</b>
                <small>{demo.name}</small>
              </span>
            </button>
            <div className="split-item-actions">
              <button
                type="button"
                className={`mlist-select is-sm${isSel ? ' is-on' : ''}`}
                onClick={() => onToggleSelect(demo.slug)}
                aria-pressed={isSel}
                aria-label={isSel ? '取消选择' : '选择'}
              >
                {isSel ? <Check size={13} aria-hidden /> : <Plus size={13} aria-hidden />}
              </button>
              <button
                type="button"
                className="mlist-icon is-sm"
                onClick={() => onOpenDetail(demo)}
                title="详情与导出"
                aria-label="详情与导出"
              >
                <FileCode2 size={14} aria-hidden />
              </button>
            </div>
          </div>
        );
      })}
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
  viewMode,
  cols,
  onCols,
  view,
  onView,
  viewTick,
  selected,
  lockedSplit,
  onToggleSelect,
  onOpenDetail,
  onAddToStudio,
}: {
  query: string;
  onQuery: (q: string) => void;
  styleLabel: string;
  styleDesc: string;
  demos: DemoMeta[];
  total: number;
  sectionMeta: DemoSection | null;
  viewMode: ViewMode;
  cols: GridCols;
  onCols: (n: GridCols) => void;
  view: ViewMode;
  onView: (v: ViewMode) => void;
  viewTick: number;
  selected: string[];
  lockedSplit: boolean;
  onToggleSelect: (slug: string) => void;
  onOpenDetail: (demo: DemoMeta) => void;
  onAddToStudio: (demo: DemoMeta) => void;
}) {
  // the input renders every keystroke; the (heavier) list re-render trails it.
  // the deferred query is paired with the family list it was made for
  const deferredQuery = useDeferredValue(query);
  const results = useMemo(() => ({ q: deferredQuery, demos }), [deferredQuery, demos]);
  const toast = useToast();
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

          {viewMode === 'grid' && (
            <Segmented
              className="cols-switch"
              label="每行列数"
              thumb="accent"
              value={cols}
              onChange={onCols}
              items={GRID_COLS.map((n) => ({ value: n, label: String(n), ariaLabel: `每行 ${n} 个` }))}
            />
          )}

          {!lockedSplit && (
            <Segmented
              className="view-switch"
              label="视图方式"
              value={view}
              onChange={onView}
              items={[
                { value: 'grid', ariaLabel: '网格视图', icon: <LayoutGrid size={15} aria-hidden /> },
                { value: 'list', ariaLabel: '列表视图', icon: <List size={15} aria-hidden /> },
                { value: 'split', ariaLabel: '主从预览', icon: <Rows3 size={15} aria-hidden /> },
              ]}
            />
          )}
        </div>
      </header>

      <div className="library-stats">
        <span className="chip mono" aria-busy={pending || undefined}>
          {list.length} / {sectionMeta?.count ?? total}
        </span>
        <span className="library-hint">
          {lockedSplit ? '冰蓝家族使用主从预览 · 左侧挑选，右侧直接交互' : '点击组件直接交互 · 舞台右上角切换明暗与重播'}
        </span>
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
      ) : viewMode === 'grid' ? (
        <div
          className="mgrid mgrid-fixed"
          style={{ '--grid-cols': cols } as React.CSSProperties}
          aria-busy={pending || undefined}
        >
          {list.map((demo, i) => (
            <MotionCard
              key={demo.slug}
              demo={demo}
              index={i}
              viewKey={viewTick}
              selected={selected.includes(demo.slug)}
              onToggleSelect={onToggleSelect}
              onOpenDetail={onOpenDetail}
              onAddToStudio={onAddToStudio}
            />
          ))}
        </div>
      ) : viewMode === 'list' ? (
        <div className="mlist" role="list">
          {list.map((demo) => {
            const isSel = selected.includes(demo.slug);
            return (
              <div
                key={demo.slug}
                role="listitem"
                className={`mlist-row${isSel ? ' is-selected' : ''}`}
                data-slug={demo.slug}
              >
                <ListPreview demo={demo} onOpenDetail={onOpenDetail} />
                <span className="mlist-code">{demo.code}</span>
                <button
                  type="button"
                  className="mlist-name"
                  onClick={() => onOpenDetail(demo)}
                  title="打开体验与代码"
                >
                  <b>{demo.name}</b>
                  <small>{demo.cn}</small>
                </button>
                <span className="mlist-cat chip mono is-quiet">{demo.sectionLabel}</span>
                <span className="mlist-tags">
                  {demo.tags.slice(0, 2).map((t) => (
                    <span key={t} className="chip mono is-quiet">#{t}</span>
                  ))}
                </span>
                <div className="mlist-actions">
                  <button
                    type="button"
                    className={`mlist-select${isSel ? ' is-on' : ''}`}
                    onClick={() => onToggleSelect(demo.slug)}
                    aria-pressed={isSel}
                    aria-label={isSel ? '取消选择' : '选择'}
                  >
                    {isSel ? <Check size={14} aria-hidden /> : <Plus size={14} aria-hidden />}
                  </button>
                  <button
                    type="button"
                    className="mlist-icon"
                    onClick={() => onOpenDetail(demo)}
                    title="查看详情与导出"
                    aria-label="查看详情与导出"
                  >
                    <FileCode2 size={15} aria-hidden />
                  </button>
                  <button
                    type="button"
                    className="mlist-icon"
                    onClick={() => onAddToStudio(demo)}
                    title="加入 Studio"
                    aria-label="加入工作台"
                  >
                    <Sparkles size={15} aria-hidden />
                  </button>
                  <button
                    type="button"
                    className="mlist-icon"
                    onClick={async () => {
                      downloadFile(`${demo.slug}.md`, demoToMarkdown(await ensureDemo(demo)), 'text/markdown;charset=utf-8');
                      toast(`已下载 ${demo.slug}.md`);
                    }}
                    title="下载 Markdown"
                    aria-label="下载 Markdown"
                  >
                    <Download size={15} aria-hidden />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="split-layout">
          <SplitBody
            list={list}
            activeSlug={splitDemo?.slug ?? ''}
            onPick={setSplitSlug}
            selected={selected}
            onToggleSelect={onToggleSelect}
            onOpenDetail={onOpenDetail}
          />
          {/* One stage, keyed per demo: switching unmounts the old demo (its
              cleanup clears the host) and boots only the newly picked one. */}
          {splitDemo && (
            <div key={splitDemo.slug} className="split-key" style={{ display: 'contents' }}>
              <SplitPreview demo={splitDemo} onOpenDetail={onOpenDetail} />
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
  selected: string[];
  onToggleSelect: (slug: string) => void;
  onClearSelection: () => void;
  onOpenDetail: (demo: DemoMeta) => void;
  onAddToStudio: (demo: DemoMeta) => void;
  onExportSelection: () => void;
}

export function LibraryView({
  style,
  section,
  selected,
  onToggleSelect,
  onClearSelection,
  onOpenDetail,
  onAddToStudio,
  onExportSelection,
}: Props) {
  const [query, setQuery] = useState('');
  const [view, setView] = useState<ViewMode>(readView);
  const [cols, setCols] = useState<GridCols>(readCols);
  const toast = useToast();

  useEffect(() => {
    try {
      localStorage.setItem(VIEW_KEY, view);
    } catch {
      /* noop */
    }
  }, [view]);

  useEffect(() => {
    try {
      localStorage.setItem(COLS_KEY, String(cols));
    } catch {
      /* noop */
    }
  }, [cols]);

  // ice is a full-bleed glass family: its components only read well in the
  // master-detail stage, so the family pins the split view and hides others.
  const lockedSplit = style === 'ice';
  const viewMode: ViewMode = lockedSplit ? 'split' : view;
  const [viewTick, setViewTick] = useState(0);
  const onView = useCallback((v: ViewMode) => {
    setView(v);
    // replay the grid entrance on every switch, even back to the same view
    setViewTick((t) => t + 1);
  }, []);

  const demos = useMemo(() => demosOfStyle(style), [style]);
  const total = countOfStyle(style);
  const sectionMeta = useMemo(() => sectionsOfStyle(style).find((s) => s.key === section) ?? null, [style, section]);

  // the selection bar lists the whole family in its original order, whether or
  // not a row is hidden by search/filter (kept from before the search moved out)
  const selectedDemos = useMemo(() => demos.filter((d) => selected.includes(d.slug)), [demos, selected]);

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
        viewMode={viewMode}
        cols={cols}
        onCols={setCols}
        view={view}
        onView={onView}
        viewTick={viewTick}
        selected={selected}
        lockedSplit={lockedSplit}
        onToggleSelect={onToggleSelect}
        onOpenDetail={onOpenDetail}
        onAddToStudio={onAddToStudio}
      />

      {selected.length > 0 && (
        <div className="selbar" role="region" aria-label="已选动效操作">
          <span className="selbar-count">
            <CheckSquare size={15} aria-hidden />
            已选 <b>{selected.length}</b> 个动效
          </span>
          <div className="selbar-actions">
            <button type="button" className="btn is-sm is-ghost" onClick={onClearSelection}>
              清空
            </button>
            <button
              type="button"
              className="btn is-sm"
              onClick={async () => {
                downloadFile('motionlab-selection.md', collectionToMarkdown(await Promise.all(selectedDemos.map(ensureDemo))), 'text/markdown;charset=utf-8');
                toast('已下载组合 Markdown');
              }}
            >
              <Download size={13} aria-hidden /> Markdown
            </button>
            <button type="button" className="btn is-sm is-accent" onClick={onExportSelection}>
              <Package size={13} aria-hidden /> 导出给 AI
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
