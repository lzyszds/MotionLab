import { useEffect } from 'react';
import type { Demo, DemoMeta, DemoPayload } from '../data';
import { applyIcePreview } from '../components/preview/icePolicies';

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

/* --- Payload: markup, CSS and init arrive as a per-family chunk ---------- */

let studioLoad: Promise<typeof import('../data/demos.payload')> | null = null;
let macaronLoad: Promise<typeof import('../data/macaron.payload')> | null = null;
let iceLoad: Promise<typeof import('../data/ice.payload')> | null = null;

const payloadPromises = new Map<string, Promise<DemoPayload>>();

/** The demo's payload, fetching (once) the chunk of the demo's family. */
export function loadPayload(meta: DemoMeta): Promise<DemoPayload> {
  let p = payloadPromises.get(meta.slug);
  if (p) return p;
  const family = meta.style === 'ice' ? iceLoad ??= import('../data/ice.payload')
    : meta.style === 'macaron' ? macaronLoad ??= import('../data/macaron.payload')
      : studioLoad ??= import('../data/demos.payload');
  p = family.then((mod) => {
    const payload = mod.PAYLOAD_BY_SLUG[meta.slug];
    if (!payload) throw new Error(`missing payload for ${meta.slug}`);
    return payload;
  });
  payloadPromises.set(meta.slug, p);
  return p;
}

/** Metadata + payload, for the callers that need both (detail sheet, exports). */
export async function ensureDemo(meta: DemoMeta): Promise<Demo> {
  return { ...meta, ...(await loadPayload(meta)) };
}

// Compiles init source once per demo. The source reads `toast` from its
// enclosing scope, so it is injected as a parameter.
const compiled = new Map<string, (toast: ToastFn) => InitFn>();

function compile(meta: DemoMeta, payload: DemoPayload): (toast: ToastFn) => InitFn {
  const cached = compiled.get(meta.slug);
  if (cached) return cached;
  // Accept both stored forms: method shorthand `init(root) {…}` (generated from
  // the HTML sources) and declaration `function init(root) {…}` (split records).
  const src = /^\s*function\s+init\s*\(/.test(payload.init)
    ? payload.init + '\nreturn init;'
    : 'const __demo = {\n' + payload.init + '\n};\nreturn __demo.init;';
  const factory = new Function(
    'toast',
    '\n"use strict";\n' + src,
  ) as (toast: ToastFn) => InitFn;
  compiled.set(meta.slug, factory);
  return factory;
}

/* --- CSS injection: each demo's scoped rules + the file's keyframes, once --- */

const injectedCss = new Map<string, string>();
function injectDemoCss(meta: DemoMeta, payload: DemoPayload) {
  if (injectedCss.has(meta.slug) || !payload.css) return;
  injectedCss.set(meta.slug, payload.css);
  const style = document.createElement('style');
  style.dataset.motionCss = meta.slug;
  style.textContent = payload.css;
  document.head.appendChild(style);
}

/* Demo CSS is shared by every mount of that demo (the live stage, the master
   list's frozen copies). The list injects a family's rules when it builds its
   list, so a mini can join later without waiting for the stage to mount a
   demo of the family (which also injects). */
const exposed = new WeakSet<DemoMeta>();
export function exposeDemoCss(metas: DemoMeta[]) {
  for (const meta of metas) {
    if (exposed.has(meta)) continue;
    exposed.add(meta);
    void loadPayload(meta).then((payload) => injectDemoCss(meta, payload), () => {});
  }
}
export function demoCssOf(meta: DemoMeta): string {
  return injectedCss.get(meta.slug) ?? '';
}

/** Source shown/copied in the UI: a named `init(root)` the caller invokes. */
export function demoInitSource(demo: Demo): string {
  return `${demo.init}\n\n// usage\nconst root = document.querySelector('.stage');\ninit(root);`;
}

/* The demo's own root: the first element that is not a full-bleed overlay.
   Fixed overlays (modals, toasts, drawers) are siblings of the root; they
   must not be sized or they would no longer cover the viewport. */
export function demoRootOf(host: HTMLElement): HTMLElement | null {
  for (const el of Array.from(host.children)) {
    if (el instanceof HTMLElement && getComputedStyle(el).position !== 'fixed') return el;
  }
  return null;
}

function markDemoRoot(host: HTMLElement) {
  const root = demoRootOf(host);
  if (root) root.dataset.demoRoot = '';
}

/** Unmount: empty the host and strip mount-time inline styles from the root
    that was just discarded. The demo's CSS is shared by every instance, so
    it is intentionally never removed here. */
export function clearMount(host: HTMLElement | null) {
  if (!host) return;
  const root = host.querySelector<HTMLElement>('[data-demo-root]');
  host.innerHTML = '';
  if (!root) return;
  delete root.dataset.demoRoot;
  delete root.dataset.icePreview;
  for (const prop of ['zoom', 'width', 'max-width']) root.style.removeProperty(prop);
  // the mini's root keeps the stylesheet's position, which would break a live
  // mount reusing it
  root.classList.remove(MINI_ROOT);
}

function render(host: HTMLElement, meta: DemoMeta, payload: DemoPayload) {
  injectDemoCss(meta, payload);
  host.innerHTML = payload.html;
  markDemoRoot(host);
  applyIcePreview(host, meta);
  try {
    compile(meta, payload)(toastBridge)(host);
  } catch (err) {
    console.error('[MotionLab] failed to mount', meta.slug, err);
  }
}

/** Mounted demo roots, so the undo of an async mount can tell "cleared" apart
    from "still mounted" when the payload lands after the card scrolled away. */
const mounted = new WeakMap<HTMLElement, symbol>();

/** Mounts a demo into `host` once its payload is loaded and `alive()` still
    holds. Returns a cancel handle; a cancelled mount also undoes itself. */
export function mountDemo(host: HTMLElement, meta: DemoMeta, alive: () => boolean = () => true) {
  const token = Symbol(meta.slug);
  mounted.set(host, token);
  let cancelled = false;
  loadPayload(meta).then(
    (payload) => {
      if (cancelled || !alive() || !host.isConnected || mounted.get(host) !== token) return;
      render(host, meta, payload);
    },
    (err) => console.error('[MotionLab] payload failed', meta.slug, err),
  );
  return () => {
    cancelled = true;
    if (mounted.get(host) === token) clearMount(host);
  };
}

/** Static rendering for thumbnails: the demo markup and CSS, no init, into a
    fresh oversized box (the design size) whose root fills it. Overlays are
    dropped — a backdrop would tint the whole thumb. Resolves with the box;
    the caller scales and crops it. */
export const MINI_W = 300;
export const MINI_H = 200;
export const MINI_ROOT = 'split-thumb-mini-root';

export function staticDemo(host: HTMLElement, meta: DemoMeta): Promise<HTMLElement | null> {
  return loadPayload(meta).then(
    (payload) => {
      if (!host.isConnected) return null;
      host.innerHTML = `<span class="split-thumb-mini" style="width:${MINI_W}px;height:${MINI_H}px">${payload.html}</span>`;
      const box = host.firstElementChild as HTMLElement;
      const root = demoRootOf(host);
      if (root) {
        for (const overlay of root.querySelectorAll(':scope > .dialog-backdrop, :scope > .drawer-backdrop, :scope > .toast-deck')) {
          overlay.remove();
        }
        root.classList.add(MINI_ROOT);
      }
      markDemoRoot(host);
      root?.setAttribute('data-demo-static', '');
      return box;
    },
    (err) => {
      console.error('[MotionLab] payload failed', meta.slug, err);
      return null;
    },
  );
}

/** Re-run a demo from scratch (fresh DOM) — used by the replay button. */
export function replayDemo(host: HTMLElement | null, meta: DemoMeta | null) {
  if (!host || !meta) return;
  loadPayload(meta).then(
    (payload) => {
      if (host.isConnected) render(host, meta, payload);
    },
    (err) => console.error('[MotionLab] replay failed', meta.slug, err),
  );
}

/** Mounts `demo` into the host while `active`; setting active false clears the
    host instead of mounting, so off-screen demos can be gated by callers. */
export function useDemoMount(
  hostRef: React.RefObject<HTMLElement | null>,
  demo: DemoMeta | null,
  mountKey = 0,
  active = true,
) {
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (!active || !demo) {
      if (host.firstChild) clearMount(host);
      mounted.delete(host);
      return;
    }
    return mountDemo(host, demo);
  }, [hostRef, demo, mountKey, active]);
}
