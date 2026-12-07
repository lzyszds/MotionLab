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
   widget itself, so demos that read --mx/--my (ice) keep their own values. */
function useGlow(ref: React.RefObject<HTMLElement | null>) {
  const raf = useRef(0);
  return (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const t = e.target as HTMLElement;
    const stage = el.querySelector<HTMLElement>('.ml-card-stage');
    const overWidget = !!t.closest('.ml-card-host');
    const leave = e.type === 'pointerleave' || !el.contains(t);
    if (!overWidget) {
      if (stage) {
        const r = stage.getBoundingClientRect();
        stage.style.setProperty('--mx', leave ? '50%' : `${e.clientX - r.left}px`);
        stage.style.setProperty('--my', leave ? '30%' : `${e.clientY - r.top}px`);
      }
      if (!leave && t.closest('.ml-card-stage') && !t.closest('.ml-card-body')) {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        cancelAnimationFrame(raf.current);
        raf.current = requestAnimationFrame(() => {
          el.style.setProperty('--cx', `${x}px`);
          el.style.setProperty('--cy', `${y}px`);
        });
      }
    }
    if (leave) {
      el.style.setProperty('--cx', '-100px');
      el.style.setProperty('--cy', '-100px');
    }
  };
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
  const hostRef = useRef<HTMLDivElement>(null);
  const [light, setLight] = useState(false);
  // Remembers where/what the gesture started on, so operating an inner widget
  // (slider, fader, draggable card) never opens the detail sheet by accident.
  const pd = useRef({ x: 0, y: 0, t: 0, onWidget: false });
  // remount key forces a fresh DOM + init() so theme switches start clean
  const [mountKey, setMountKey] = useState(0);
  const toast = useToast();
  useDemoMount(hostRef, demo, mountKey);

  // Entrance runs once per view switch: two frames to let the browser paint
  // the hidden state, then the CSS animation takes over.
  const isIn = useDelayedFlag(viewKey);

  const cardRef = useRef<HTMLElement>(null);
  const glow = useGlow(cardRef);

  return (
    <article
      ref={cardRef}
      className={`ml-card${selected ? ' is-selected' : ''}${isIn ? ' is-in' : ''}`}
      data-demo-card
      data-slug={demo.slug}
      style={{ '--i': Math.min(index, 12) } as React.CSSProperties}
      onPointerMove={glow}
      onPointerLeave={glow}
    >
      <div
        className={`stage mstage ml-card-stage style-${demo.style}${light ? ' is-light' : ''}`}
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
            onClick={() => replayDemo(hostRef.current, demo)}
          >
            <RotateCw size={12} aria-hidden />
          </button>
        </div>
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
