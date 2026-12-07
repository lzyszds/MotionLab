import { useCallback, useEffect, useState } from 'react';
import { Monitor, Moon, Sun, Command, BookOpen } from 'lucide-react';
import { Sidebar, type NavState } from './components/Sidebar';
import { LibraryView } from './views/LibraryView';
import { StudioView } from './views/StudioView';
import { DetailModal } from './components/DetailModal';
import { useStyle, useTheme, useToast } from './components/hooks';
import { DEMO_BY_SLUG, STYLES, type Demo, type StyleKey } from './data';
import { setToastBridge } from './lib/runtime';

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
  const [mobileNav, setMobileNav] = useState(false);
  const { theme, setTheme } = useTheme();
  const { style, setStyle } = useStyle();
  const toast = useToast();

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
    (demo: Demo) => {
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
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        const input = document.querySelector<HTMLInputElement>('.search-field input');
        if (input) {
          e.preventDefault();
          input.focus();
          input.select();
        }
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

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
        <header className="topbar">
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
            <span>MotionLab</span>
            <em>/</em>
            <b>{nav.view === 'studio' ? '导出 Studio' : (nav.section ? '动效库' : '全部动效')}</b>
            <em>·</em>
            <span>{STYLES[style].label}</span>
          </div>

          <div className="topbar-spacer" />

          <div className="topbar-kbd" aria-hidden>
            <Command size={12} />
            <span>K</span>
            <small>搜索</small>
          </div>

          <div className="topbar-actions">
            {nav.view === 'library' && (
              <button
                type="button"
                className={`btn is-sm topbar-studio-btn${selected.length ? ' is-primary' : ''}`}
                onClick={addAllSelected}
                disabled={!selected.length}
                title="把已选动效加入 Studio"
              >
                <span>加入 Studio{selected.length ? ` (${selected.length})` : ''}</span>
              </button>
            )}

            <div className="theme-switch" role="group" aria-label="配色模式">
              <button
                type="button"
                className={`theme-opt${theme === 'light' ? ' is-on' : ''}`}
                onClick={() => setTheme('light')}
                aria-label="浅色"
                aria-pressed={theme === 'light'}
              >
                <Sun size={14} aria-hidden />
              </button>
              <button
                type="button"
                className={`theme-opt${theme === 'system' ? ' is-on' : ''}`}
                onClick={() => setTheme('system')}
                aria-label="跟随系统"
                aria-pressed={theme === 'system'}
              >
                <Monitor size={14} aria-hidden />
              </button>
              <button
                type="button"
                className={`theme-opt${theme === 'dark' ? ' is-on' : ''}`}
                onClick={() => setTheme('dark')}
                aria-label="深色"
                aria-pressed={theme === 'dark'}
              >
                <Moon size={14} aria-hidden />
              </button>
            </div>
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
              onOpenDetail={setDetail}
              onAddToStudio={addToStudio}
              onExportSelection={() => {
                setPicked((prev) => [...new Set([...prev, ...selected])]);
                setSelected([]);
                setNav({ view: 'studio', section: null });
              }}
            />
          ) : (
            <StudioView
              style={style}
              picked={picked}
              onRemove={removeFromStudio}
              onAdd={(slug) => setPicked((prev) => (prev.includes(slug) ? prev : [...prev, slug]))}
              onClear={() => setPicked([])}
            />
          )}
        </div>
      </main>

      <DetailModal demo={detail} onClose={() => setDetail(null)} />
    </div>
  );
}
