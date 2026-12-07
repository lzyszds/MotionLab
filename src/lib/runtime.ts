import { useEffect } from 'react';
import type { Demo } from '../data';

/* =========================================================================
   Runtime — mounts a demo's HTML into a host element and runs its original
   `init(root)` source. Demos are user-driven (click/drag/hover); the only
   global they share is `toast()`, which we bridge to the app's toast system.
   ========================================================================= */

export type InitFn = (root: HTMLElement) => void;

type ToastFn = (msg: string) => void;
let toastBridge: ToastFn = () => {};
export function setToastBridge(fn: ToastFn) {
  toastBridge = fn;
}

// Compiles init source once per demo. The source reads `toast` from its
// enclosing scope, so it is injected as a parameter.
const compiled = new Map<string, (toast: ToastFn) => InitFn>();

function compile(demo: Demo): (toast: ToastFn) => InitFn {
  const cached = compiled.get(demo.slug);
  if (cached) return cached;
  // Accept both stored forms: method shorthand `init(root) {…}` (generated from
  // the HTML sources) and declaration `function init(root) {…}` (split records).
  const src = /^\s*function\s+init\s*\(/.test(demo.init)
    ? demo.init + '\nreturn init;'
    : 'const __demo = {\n' + demo.init + '\n};\nreturn __demo.init;';
  const factory = new Function(
    'toast',
    '\n"use strict";\n' + src,
  ) as (toast: ToastFn) => InitFn;
  compiled.set(demo.slug, factory);
  return factory;
}

/* --- CSS injection: each demo's scoped rules + the file's keyframes, once --- */

const injectedCss = new Set<string>();
function injectDemoCss(demo: Demo) {
  if (injectedCss.has(demo.slug) || !demo.css) return;
  injectedCss.add(demo.slug);
  const style = document.createElement('style');
  style.dataset.motionCss = demo.slug;
  style.textContent = demo.css;
  document.head.appendChild(style);
}

/** Source shown/copied in the UI: a named `init(root)` the caller invokes. */
export function demoInitSource(demo: Demo): string {
  return `${demo.init}\n\n// usage\nconst root = document.querySelector('.stage');\ninit(root);`;
}

/* The demo's own root: the first element that is not a full-bleed overlay.
   Fixed overlays (modals, toasts, drawers) are siblings of the root; they
   must not be scaled or they would no longer cover the viewport. */
export function demoRootOf(host: HTMLElement): HTMLElement | null {
  for (const el of Array.from(host.children)) {
    if (el instanceof HTMLElement && getComputedStyle(el).position !== 'fixed') return el;
  }
  return null;
}

function markDemoRoot(host: HTMLElement, demo: Demo) {
  const root = demoRootOf(host);
  if (!root) return;
  root.dataset.demoRoot = '';
  // A CSS `zoom` does not help a component that sizes itself with
  // container-query units (they read the post-zoom box). Pair the scale with a
  // container query at the component's own width so it still lays out as if
  // it were at full size.
  const q = demo.css?.match(/@container\s+[^{]*\{\s*min-width:\s*(\d+)px/);
  if (!q || !demo.css?.includes('cqw') && !demo.css?.includes('cqi')) return;
  root.style.setProperty('--cq-w', `${Number(q[1]) - 1}px`);
}

/** Unmount: empty the host and strip mount-time inline styles from the root
    that was just discarded. The demo's CSS is shared by every instance, so it
    is intentionally never removed here. */
export function clearMount(host: HTMLElement | null) {
  if (!host) return;
  const root = host.querySelector<HTMLElement>('[data-demo-root]');
  host.innerHTML = '';
  if (!root) return;
  delete root.dataset.demoRoot;
  delete root.dataset.icePreview;
  for (const prop of ['zoom', 'width', 'max-width']) root.style.removeProperty(prop);
}

export function mountDemo(host: HTMLElement, demo: Demo): () => void {
  injectDemoCss(demo);
  host.innerHTML = demo.html;
  markDemoRoot(host, demo);
  try {
    const init = compile(demo)(toastBridge);
    init(host);
  } catch (err) {
    console.error('[MotionLab] failed to mount', demo.slug, err);
  }
  return () => clearMount(host);
}

/** Re-run a demo from scratch (fresh DOM) — used by the replay button. */
export function replayDemo(host: HTMLElement | null, demo: Demo) {
  if (!host) return;
  host.innerHTML = demo.html;
  markDemoRoot(host, demo);
  try {
    compile(demo)(toastBridge)(host);
  } catch (err) {
    console.error('[MotionLab] replay failed', demo.slug, err);
  }
}

/** Mounts `demo` into the host while `active`; setting active false clears the
    host instead of mounting, so off-screen demos can be gated by callers. */
export function useDemoMount(
  hostRef: React.RefObject<HTMLElement | null>,
  demo: Demo | null,
  mountKey = 0,
  active = true,
) {
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (!active || !demo) {
      if (host.firstChild) clearMount(host);
      return;
    }
    return mountDemo(host, demo);
  }, [hostRef, demo, mountKey, active]);
}
