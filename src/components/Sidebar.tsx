import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  LayoutGrid,
  Wand2,
  Layers,
  BrainCircuit,
  Move3d,
  SlidersHorizontal,
  PanelTop,
  ListTree,
  LayoutDashboard,
  Palette,
  ChevronDown,
  Check,
  Wallet,
  Sticker,
  Hand,
  PanelsTopLeft,
  Command,
  Droplet,
  SquareStack,
  BellRing,
  Layers2,
  type LucideIcon,
} from 'lucide-react';
import { STYLE_KEYS, STYLES, countOfStyle, sectionsOfStyle, type StyleKey } from '../data';
import { FamilySwatch } from './FamilySwatch';

/* One spring glider per nav container. It measures the active item in the
   container's own coordinates, so it scrolls with the content. */
function useNavGlider(deps: readonly unknown[]) {
  const rootRef = useRef<HTMLDivElement>(null);
  const gliderRef = useRef<HTMLSpanElement>(null);
  const depsKey = JSON.stringify(deps);
  const measure = useCallback(() => {
    const root = rootRef.current;
    const glider = gliderRef.current;
    if (!root || !glider) return;
    const item = root.querySelector<HTMLElement>('[data-nav-active]');
    if (!item || item.offsetParent === null) {
      glider.style.setProperty('--g-vis', '0');
      return;
    }
    glider.style.setProperty('--g-top', `${item.offsetTop}px`);
    glider.style.setProperty('--g-h', `${item.offsetHeight}px`);
    const first = glider.style.getPropertyValue('--g-vis') !== '1';
    glider.style.setProperty('--g-vis', '1');
    // The very first placement (open / family switch) is a cut, not a sweep.
    if (first) {
      glider.style.setProperty('--g-instant', '1');
      requestAnimationFrame(() =>
        requestAnimationFrame(() => glider.style.removeProperty('--g-instant')),
      );
    }
  }, []);
  useLayoutEffect(measure, [measure, depsKey]);
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
  }, [measure]);
  return { rootRef, gliderRef };
}

const ICON_BY_TYPE: Record<string, LucideIcon> = {
  feedback: Layers,
  nav: Move3d,
  form: ListTree,
  data: PanelTop,
  ai: BrainCircuit,
  control: SlidersHorizontal,
  layout: LayoutDashboard,
  pocket: Wallet,
  picker: Palette,
  sticker: Sticker,
  tactile: Hand,
  ui: PanelsTopLeft,
};

// ice family: one glyph per section, and the liquid pack gets its own.
const ICON_BY_SECTION: Record<string, LucideIcon> = {
  'ice-picker': Command,
  'ice-nav': Move3d,
  'ice-feedback': Layers,
  'ice-form': ListTree,
  'ice-pocket': Wallet,
  'ice-layout': LayoutDashboard,
  'ice-data': PanelTop,
  'ice-ext-nav': SquareStack,
  'ice-ext-feedback': BellRing,
  'ice-ext-form': ListTree,
  'ice-ext-surface': Layers2,
};
const ICON_BY_PACK: Record<string, LucideIcon> = { liquid: Droplet };

const PACK_TITLE: Record<string, string> = {
  pro: 'Pro · 实战微交互',
  curated: 'Curated · 精选高定',
  pro2: 'Pro Vol.2 · 进阶',
  tactile: 'Tactile · 触感磨砂',
  tactile2: 'Tactile Vol.2 · 进阶触感',
  ice: 'Ice · 瑞士玻璃',
  liquid: 'Liquid · 冰蓝液态',
};

export interface NavState {
  view: 'library' | 'studio';
  section: string | null;
}

interface Props {
  nav: NavState;
  style: StyleKey;
  onStyleChange: (style: StyleKey) => void;
  onNavigate: (nav: NavState) => void;
}

export function Sidebar({ nav, style, onStyleChange, onNavigate }: Props) {
  const sections = sectionsOfStyle(style);
  // group order follows the sections' own order, so each family's packs show as-is
  const packOrder = [...new Set(sections.map((s) => s.pack))];
  const total = countOfStyle(style);

  const navGlider = useNavGlider([nav.view, nav.section, style, sections.length]);
  const sectionGlider = useNavGlider([nav.view, nav.section, style, sections.length, total]);

  const [pickerOpen, setPickerOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  // close on outside click / Esc — the picker is the only popover in the shell
  useEffect(() => {
    if (!pickerOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!pickerRef.current?.contains(e.target as Node)) setPickerOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPickerOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [pickerOpen]);

  return (
    <aside
      className="sidebar ml-specular"
      aria-label="主导航"
      data-specular
    >
      <div className="sidebar-brand-wrap" ref={pickerRef}>
        <button
          type="button"
          className={`sidebar-brand${pickerOpen ? ' is-open' : ''}`}
          onClick={() => setPickerOpen((v) => !v)}
          aria-haspopup="listbox"
          aria-expanded={pickerOpen}
          aria-label={`当前设计风格：${STYLES[style].label}，点击切换`}
        >
          <div className="sidebar-logo" aria-hidden>
            <span />
            <span />
            <span />
            <span className="sidebar-logo-glint" />
          </div>
          <div className="sidebar-brand-text">
            <b>MotionLab</b>
            <small>{STYLES[style].label}</small>
          </div>
          <ChevronDown size={14} className="sidebar-brand-caret" aria-hidden />
        </button>

        {pickerOpen && (
          <div className="ml-style-menu" role="listbox" aria-label="设计风格">
            {STYLE_KEYS.map((key) => (
              <button
                key={key}
                type="button"
                role="option"
                aria-selected={style === key}
                className={`ml-style-menu-item${style === key ? ' is-on' : ''}`}
                onClick={() => {
                  onStyleChange(key);
                  setPickerOpen(false);
                }}
              >
                <FamilySwatch family={key} />
                <span className="ml-style-menu-text">
                  <b>{STYLES[key].label}</b>
                  <small>{STYLES[key].desc}</small>
                </span>
                {style === key && <Check size={14} aria-hidden />}
              </button>
            ))}
          </div>
        )}
      </div>

      <nav className="sidebar-nav" ref={navGlider.rootRef}>
        <span className="nav-glider" ref={navGlider.gliderRef} aria-hidden />
        <button
          type="button"
          className={`nav-item${nav.view === 'library' && !nav.section ? ' is-active' : ''}`}
          data-nav-active={nav.view === 'library' && !nav.section ? '' : undefined}
          aria-current={nav.view === 'library' && !nav.section ? 'page' : undefined}
          onClick={() => onNavigate({ view: 'library', section: null })}
        >
          <LayoutGrid size={16} aria-hidden />
          <span>全部动效</span>
          <em className="nav-count">{total}</em>
        </button>
        <button
          type="button"
          className={`nav-item${nav.view === 'studio' ? ' is-active' : ''}`}
          data-nav-active={nav.view === 'studio' ? '' : undefined}
          aria-current={nav.view === 'studio' ? 'page' : undefined}
          onClick={() => onNavigate({ view: 'studio', section: null })}
        >
          <Wand2 size={16} aria-hidden />
          <span>导出 Studio</span>
        </button>
      </nav>

      <div className="sidebar-sections" ref={sectionGlider.rootRef}>
        <span className="nav-glider" ref={sectionGlider.gliderRef} aria-hidden />
        {total === 0 && (
          <p className="style-empty">「{STYLES[style].label}」风格暂无组件，往里添加即可出现在这里。</p>
        )}

        {packOrder.map((pack) => {
          const group = sections.filter((s) => s.pack === pack);
          if (!group.length) return null;
          return (
            <div className="sidebar-group" key={pack}>
              <p className="sidebar-label">{PACK_TITLE[pack] ?? pack.toUpperCase()}</p>
              {group.map((s) => {
                const Icon = ICON_BY_SECTION[s.key] ?? ICON_BY_PACK[s.pack] ?? ICON_BY_TYPE[s.type] ?? LayoutGrid;
                const active = nav.view === 'library' && nav.section === s.key;
                return (
                  <button
                    key={s.key}
                    type="button"
                    className={`nav-item is-sub${active ? ' is-active' : ''}`}
                    data-nav-active={active ? '' : undefined}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => onNavigate({ view: 'library', section: s.key })}
                    title={s.desc}
                  >
                    <Icon size={15} aria-hidden />
                    <span>{s.name}</span>
                    <em className="nav-count">{s.count}</em>
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>

      <footer className="sidebar-foot">
        <p>
          {total} 个动效 · {sections.length ? new Set(sections.map((s) => s.pack)).size : 0} 套动效集
          <br />
          <span>为 Claude Code · Cursor · 任意 Agent 而设计</span>
        </p>
      </footer>
    </aside>
  );
}
