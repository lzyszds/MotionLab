import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Monitor, Moon, Sun, Command, BookOpen, Search, ChevronRight, ChevronDown, Plus, Check } from 'lucide-react';
import { Sidebar, type NavState } from './components/Sidebar';
import { LibraryView } from './views/LibraryView';
import { StudioView } from './views/StudioView.lazy';
import { DetailModal } from './components/DetailModal.lazy';
import { Segmented } from './components/ui';
import { FamilySwatch } from './components/FamilySwatch';
import { useStyle, useTheme, useToast } from './components/hooks';
import { DEMO_BY_SLUG, STYLE_KEYS, STYLES, type Demo, type DemoMeta, type StyleKey } from './data';
import { ensureDemo, setToastBridge } from './lib/runtime';

const STUDIO_KEY = 'motionlab.studio';

function loadPicked(): string[] {
  try {
    const raw = localStorage.getItem(STUDIO_KEY);
    const arr = raw ? (JSON.parse(raw) as string[]) : [];
    return arr.filter((s) => DEMO_BY_SLUG[s]);
  } catch {
    return [];
  }
}

export default function App() {
  const [nav, setNav] = useState<NavState>({ view: 'library', section: null });
  const [selected, setSelected] = useState<string[]>([]);
  const [picked, setPicked] = useState<string[]>(loadPicked);
  const [detail, setDetail] = useState<Demo | null>(null);
  // the sheet needs the demo's payload; open it once that has loaded
  const openDetail = useCallback(async (meta: DemoMeta) => {
    setDetail(await ensureDemo(meta));
  }, []);
  const [mobileNav, setMobileNav] = useState(false);
  const { theme, setTheme } = useTheme();
  const { style, setStyle } = useStyle();
  const toast = useToast();
  const crumbRef = useRef<HTMLDivElement>(null);
  const [crumbOpen, setCrumbOpen] = useState(false);

  useEffect(() => {
    if (!crumbOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!crumbRef.current?.contains(e.target as Node)) setCrumbOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setCrumbOpen(false);
    document.addEventListener('pointerdown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [crumbOpen]);

  // A pick from another family must not carry over: its ids only exist there.
  const switchStyle = useCallback(
    (next: StyleKey) => {
      if (next === style) return;
      setStyle(next);
      setSelected([]);
      setNav({ view: 'library', section: null });
    },
    [style, setStyle],
  );

  useEffect(() => {
    try {
      localStorage.setItem(STUDIO_KEY, JSON.stringify(picked));
    } catch {
      /* noop */
    }
  }, [picked]);

  useEffect(() => {
    setToastBridge((msg) => toast(msg, 'info'));
  }, [toast]);

  const toggleSelect = useCallback((slug: string) => {
    setSelected((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
  }, []);

  const addToStudio = useCallback(
    (demo: DemoMeta) => {
      setPicked((prev) => (prev.includes(demo.slug) ? prev : [...prev, demo.slug]));
      toast(`已加入 Studio：${demo.cn}`, 'info');
    },
    [toast],
  );

  const removeFromStudio = useCallback((slug: string) => {
    setPicked((prev) => prev.filter((s) => s !== slug));
  }, []);

  const addAllSelected = useCallback(() => {
    if (!selected.length) return;
    setPicked((prev) => [...new Set([...prev, ...selected])]);
    setSelected([]);
    setNav({ view: 'studio', section: null });
  }, [selected]);

  // Specular edge light: one passive listener writes --mx/--my on whichever
  // [data-specular] surface the pointer is over (rAF-throttled, fine pointers only).
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0;
    let el: HTMLElement | null = null;
    let x = 0;
    let y = 0;
    const onMove = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest<HTMLElement>('[data-specular]') ?? null;
      if (target !== el) {
        if (el) el.style.setProperty('--ml-hot', '0.35');
        el = target;
        if (el) el.style.setProperty('--ml-hot', '1');
      }
      if (!el) return;
      x = e.clientX;
      y = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${x - r.left}px`);
        el.style.setProperty('--my', `${y - r.top}px`);
      });
    };
    const onLeave = () => {
      if (el) el.style.setProperty('--ml-hot', '0.35');
      el = null;
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // ⌘K focuses search (delegated to LibraryView input if present)
  const focusSearch = useCallback(() => {
    const input = document.querySelector<HTMLInputElement>('.search-field input');
    if (input) {
      input.focus();
      input.select();
    }
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        const input = document.querySelector<HTMLInputElement>('.search-field input');
        if (input) {
          e.preventDefault();
          focusSearch();
        }
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [focusSearch]);

  return (
    <div className={`app ml-shell${mobileNav ? ' nav-open' : ''}`}>
      <div
        className="app-sidebar"
        onClick={(e) => {
          // the brand opens the style picker; that tap must not close the drawer
          if ((e.target as HTMLElement).closest('.sidebar-brand-wrap')) return;
          setMobileNav(false);
        }}
      >
        <Sidebar
          nav={nav}
          style={style}
          onStyleChange={switchStyle}
          onNavigate={(n) => {
            setNav(n);
            setMobileNav(false);
          }}
        />
      </div>

      <main className="app-main">
        <header className="topbar ml-specular" data-specular>
          <button
            type="button"
            className="icon-btn is-ghost topbar-burger"
            aria-label="打开导航"
            aria-expanded={mobileNav}
            onClick={() => setMobileNav((v) => !v)}
          >
            <BookOpen size={18} aria-hidden />
          </button>

          <div className="topbar-crumb">
            <span className="topbar-mark" aria-hidden>
              <i />
            </span>
            <span className="crumb-pill">MotionLab</span>
            <ChevronRight className="crumb-sep" size={12} aria-hidden />
            <b className="crumb-pill is-current">
              {nav.view === 'studio' ? '导出 Studio' : nav.section ? '动效库' : '全部动效'}
            </b>

            <div className="crumb-family-wrap" ref={crumbRef}>
              <button
                type="button"
                className={`crumb-family${crumbOpen ? ' is-open' : ''}`}
                aria-expanded={crumbOpen}
                aria-haspopup="listbox"
                onClick={() => setCrumbOpen((v) => !v)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setCrumbOpen(true);
                  }
                }}
                title="切换设计家族"
              >
                <FamilySwatch family={style} size={12} />
                {STYLES[style].label}
                <ChevronDown size={12} className="crumb-caret" aria-hidden />
              </button>
              {crumbOpen && (
                <div className="crumb-menu ml-glass ml-specular" data-specular role="listbox" aria-label="设计家族">
                  {STYLE_KEYS.map((k) => (
                    <button
                      key={k}
                      type="button"
                      role="option"
                      aria-selected={k === style}
                      className={`crumb-menu-item${k === style ? ' is-on' : ''}`}
                      onClick={() => {
                        setCrumbOpen(false);
                        switchStyle(k);
                      }}
                    >
                      <FamilySwatch family={k} size={16} />
                      <span>{STYLES[k].label}</span>
                      {k === style && <Check size={13} aria-hidden />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="topbar-spacer" />

          {nav.view === 'library' && (
            <button type="button" className="topbar-search" onClick={focusSearch} title="聚焦搜索">
              <Search size={13} aria-hidden />
              <span>搜索动效</span>
              <kbd aria-hidden>
                <Command size={11} />
                K
              </kbd>
            </button>
          )}

          <div className="topbar-actions">
            {nav.view === 'library' && (
              <button
                type="button"
                className={`btn is-sm topbar-studio-btn${selected.length ? ' is-primary is-live' : ''}`}
                onClick={addAllSelected}
                disabled={!selected.length}
                title="把已选动效加入 Studio"
              >
                {selected.length ? <span className="studio-count">{selected.length}</span> : <Plus size={13} aria-hidden />}
                <span>加入 Studio</span>
              </button>
            )}

            <Segmented
              className="theme-switch"
              label="配色模式"
              thumb="theme"
              value={theme}
              onChange={setTheme}
              items={[
                { value: 'light', ariaLabel: '浅色', icon: <Sun size={14} aria-hidden /> },
                { value: 'system', ariaLabel: '跟随系统', icon: <Monitor size={14} aria-hidden /> },
                { value: 'dark', ariaLabel: '深色', icon: <Moon size={14} aria-hidden /> },
              ]}
            />
          </div>
        </header>

        <div className="app-scroll">
          {nav.view === 'library' ? (
            <LibraryView
              style={style}
              section={nav.section}
              selected={selected}
              onToggleSelect={toggleSelect}
              onClearSelection={() => setSelected([])}
              onOpenDetail={openDetail}
              onAddToStudio={addToStudio}
              onExportSelection={() => {
                setPicked((prev) => [...new Set([...prev, ...selected])]);
                setSelected([]);
                setNav({ view: 'studio', section: null });
              }}
            />
          ) : (
            <Suspense fallback={null}>
              <StudioView
                style={style}
                picked={picked}
                onRemove={removeFromStudio}
                onAdd={(slug) => setPicked((prev) => (prev.includes(slug) ? prev : [...prev, slug]))}
                onClear={() => setPicked([])}
              />
            </Suspense>
          )}
        </div>
      </main>

      {detail && (
        <Suspense fallback={null}>
          <DetailModal demo={detail} onClose={() => setDetail(null)} />
        </Suspense>
      )}
    </div>
  );
}
