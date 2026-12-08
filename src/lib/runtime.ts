import { useEffect, useState } from 'react';
import type { Demo, DemoMeta, DemoPayload, StyleKey } from '../data';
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

type FamilyPayload = { PAYLOAD_BY_SLUG: Record<string, DemoPayload> };
const familyLoads = new Map<string, Promise<FamilyPayload>>();
const FAMILY_PAYLOAD: Record<StyleKey, () => Promise<FamilyPayload>> = {
  studio: () => import('../data/demos.payload'),
  macaron: () => import('../data/macaron.payload'),
  ice: () => import('../data/ice.payload'),
  neu: () => import('../data/neu.payload'),
  geo: () => import('../data/geo.payload'),
  comic: () => import('../data/comic.payload'),
};

const payloadPromises = new Map<string, Promise<DemoPayload>>();
const payloadCache = new Map<string, DemoPayload>();

/** The demo's payload, fetching (once) the chunk of the demo's family. */
export function loadPayload(meta: DemoMeta): Promise<DemoPayload> {
  let p = payloadPromises.get(meta.slug);
  if (p) return p;
  let family = familyLoads.get(meta.style);
  if (!family) {
    family = FAMILY_PAYLOAD[meta.style]();
    familyLoads.set(meta.style, family);
  }
  p = family.then((mod) => {
    const payload = mod.PAYLOAD_BY_SLUG[meta.slug];
    if (!payload) throw new Error(`missing payload for ${meta.slug}`);
    payloadCache.set(meta.slug, payload);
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

// The payload a host renders: what it starts with, plus the demo it belongs to
// (a start runs in the markup that carried its own payload, not a later one).
export type MountedPayload = DemoPayload & { slug: string; style: StyleKey };

function compile(payload: MountedPayload): (toast: ToastFn) => InitFn {
  const cached = compiled.get(payload.slug);
  if (cached) return cached;
  // Accept both stored forms: method shorthand `init(root) {…}` (generated from
  // the HTML sources) and declaration `function init(root) {…}` (split records).
  const decl = /^[\s\S]{0,20}\bfunction\s+init\s*\(/.test(payload.init);
  const src = decl ? payload.init + '\nreturn init;' : 'const __demo = {\n' + payload.init + '\n};\nreturn __demo.init;';
  const factory = new Function(
    'toast',
    '\n"use strict";\n' + src,
  ) as (toast: ToastFn) => InitFn;
  compiled.set(payload.slug, factory);
  return factory;
}

/* --- CSS injection: each demo's scoped rules + the file's keyframes, once --- */

const injectedCss = new Map<string, string>();
/** Injects a demo's CSS now (its payload must be loaded). */
export function injectDemoCss(payload: MountedPayload) {
  if (injectedCss.has(payload.slug) || !payload.css) return;
  injectedCss.set(payload.slug, payload.css);
  // the stored rules keep their own scope: each closes over its stage, some
  // already scoped by the generator. Re-keying `body` here matched sentence
  // ends in comments and broke every demo's stylesheet.
  const style = document.createElement('style');
  style.dataset.motionCss = payload.slug;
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
    void loadPayload(meta).then((payload) => injectDemoCss({ ...payload, slug: meta.slug, style: meta.style }), () => {});
  }
}
export function demoCssOf(meta: DemoMeta): string {
  return injectedCss.get(meta.slug) ?? '';
}

/** Source shown/copied in the UI: a named `init(root)` the caller invokes. */
export function demoInitSource(demo: Demo): string {
  return `${demo.init}\n\n// usage\nconst root = document.querySelector('.stage');\ninit(root);`;
}

/* Placeholder elements are not roots: some demos lead with a class-less
   `<svg>` icon (an SVGElement, not an HTMLElement). */
const isPlaceholder = (el: Element) => el.tagName === 'INPUT' || el.tagName === 'SVG';

/* HTML tag and static attributes of a demo's markup, for the JSX host that
   renders it. The host writes the markup as HTML text rather than imperative
   children: React keeps no children of the elements it renders this way, so a
   later re-render cannot move a demo root out of its host (it would land in a
   host already emptied, leaving the row blank). */
export type HostMarkup = { tag: string; attrs: Record<string, string>; html: string };

export function hostMarkupOf(html: string): HostMarkup {
  const root = new DOMParser().parseFromString(html, 'text/html').body.firstElementChild as HTMLElement | null;
  const attrs: Record<string, string> = {};
  if (root) for (const { name, value } of Array.from(root.attributes)) attrs[name] = value;
  return { tag: root?.tagName.toLowerCase() ?? 'div', attrs, html };
}

/* Attributes React would take as props rather than as attributes (handlers,
   `ref`, React's own escapes) are passed as lower-cased attribute strings;
   those starting with `on` (inline handlers) are dropped. `style` goes
   through the DOM's parser, since React wants a mapping and its inline form
   round-trips there. */
function parsedStyle(css: string): React.CSSProperties {
  const probe = document.createElement('div');
  probe.setAttribute('style', css);
  const style: Record<string, string> = {};
  for (let i = 0; i < probe.style.length; i++) {
    const prop = probe.style.item(i);
    style[prop.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())] = probe.style.getPropertyValue(prop);
  }
  return style as React.CSSProperties;
}

export function hostProps(markup: HostMarkup) {
  const attrs: Record<string, string | React.CSSProperties> = {};
  for (const [name, value] of Object.entries(markup.attrs)) {
    if (name.startsWith('on') || name === 'data-demo-root') continue;
    if (name === 'class') attrs.className = value;
    else if (name === 'style') attrs.style = parsedStyle(value);
    else attrs[/^(ref|key|children|dangerously[A-Z]\w*)$/.test(name) ? name.toLowerCase() : name] = value;
  }
  return { ...attrs, dangerouslySetInnerHTML: { __html: markup.html } };
}

/** The root a host renders: the markup's top-level element. */
export function rootOfRendered(host: HTMLElement): HTMLElement | null {
  const root = host.firstElementChild;
  return root instanceof HTMLElement && !isPlaceholder(root) ? root : null;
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
}

/** The designed stage a preview measures its widget in, like the detail
    stage's (a widget's own height is fixed once its styles are in). */
const DOC_W = 344;
const DOC_H = 204;

/** Gives a preview host its picture before anything is shown: the demo's
    styles and a box at the stage's designed size, so the widget lands at the
    size it was designed for on the first paint (not a re-layout per frame).
    Cleared by `releaseThumb` when the host goes back to a live stage. */
export function prepareThumb(host: HTMLElement, payload: MountedPayload) {
  injectDemoCss(payload);
  host.style.minWidth = `${DOC_W}px`;
  host.style.minHeight = `${DOC_H}px`;
}

/** The miniatures are seen, not operated: a widget's fixed dialogs and the
    like must not ride on top of the app when it is rendered designed-size. */
const OVERLAY_SEL = ':scope > .dialog-backdrop, :scope > .drawer-backdrop, :scope > .toast-deck';

/** The thumbnails' inner room, inset by the frame's padding (see `.mlist-live`). */
function innerSize(el: HTMLElement) {
  const cs = getComputedStyle(el);
  return {
    w: el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight),
    h: el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom),
  };
}

/** A thumb shows the widget at its designed size shrunk by a transform: the
    same picture on every row, the same proportions as the detail stage. Runs
    after the start, with the markup it started. */
function useThumb(host: HTMLElement | null, frame: HTMLElement | null, started: HostMarkup | null) {
  useEffect(() => {
    if (!host || !frame || !started) return;
    const fit = () => {
      const root = host.querySelector<HTMLElement>('[data-demo-root]');
      // a start replacing the content takes its mark with it: measured again
      if (!root) return;
      for (const el of Array.from(host.children)) if (el !== root && el.matches(OVERLAY_SEL)) (el as HTMLElement).style.display = 'none';
      const room = innerSize(frame);
      const w = root.offsetWidth;
      const h = root.offsetHeight;
      if (w < 2 || h < 2) return;
      // never upscaled: a small widget stays small, centred
      root.style.transform = `translate(-50%, -50%) scale(${Math.min(1, room.w / (w + 24), room.h / (h + 24))})`;
      root.setAttribute('data-thumb-fit', '');
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(frame);
    ro.observe(host);
    return () => ro.disconnect();
  }, [host, frame, started]);
}

/** Runs the demo in a host that renders its markup (see HostMarkup). Many
    inits replace the host's content themselves (`root.innerHTML = …`): the
    root is tagged after the init, since that element is the final one. */
export function startRendered(host: HTMLElement, payload: MountedPayload) {
  injectDemoCss(payload);
  try {
    compile(payload)(toastBridge)(host);
  } catch (err) {
    console.error('[MotionLab] failed to mount', payload.slug, err);
  }
  const root = host.firstElementChild;
  if (root instanceof HTMLElement) root.setAttribute('data-demo-root', '');
  applyIcePreview(host, payload);
}

/* Starts that have run in a host, per demo: a render of the same demo renders
   the same markup, and the start must not run twice in that markup. Cleared
   when the host changes demo, and when a start leaves the host empty (the next
   render of the demo runs it again instead of the card showing nothing). */
const started = new WeakMap<HTMLElement, string>();

/** Renders `demo`'s markup in its host and runs the demo once it is there
    (see HostMarkup). */
function useHostMount(host: HTMLElement | null, meta: DemoMeta | null, thumb: boolean) {
  const slug = meta?.slug ?? null;
  // the markup and its payload (CSS and init) arrive with the family chunk; a
  // start needs the payload that came with the markup it runs in
  const [state, setState] = useState<{ slug: string | null; markup: HostMarkup | null; payload: MountedPayload | null }>(() => {
    const found = meta ? payloadCache.get(meta.slug) : undefined;
    const payload = found && meta ? { ...found, slug: meta.slug, style: meta.style } : null;
    return { slug, markup: payload ? hostMarkupOf(payload.html) : null, payload };
  });
  // a host reused for another demo renders nothing from the previous one
  const reset = state.slug !== slug;
  if (reset) setState({ slug, markup: null, payload: null });
  useEffect(() => {
    if (!meta) return;
    let alive = true;
    void loadPayload(meta).then(
      (payload) => {
        if (alive) setState({ slug: meta.slug, markup: hostMarkupOf(payload.html), payload: { ...payload, slug: meta.slug, style: meta.style } });
      },
      (err) => console.error('[MotionLab] payload failed', meta.slug, err),
    );
    return () => {
      alive = false;
    };
  }, [meta, reset]);
  const markup = reset ? null : state.markup;
  const payload = reset ? null : state.payload;
  useEffect(() => {
    if (!host || !payload) return;
    if (started.get(host) === payload.slug) return;
    started.set(host, payload.slug);
    // a thumb's picture is sized before it is shown; the stage waits for the
    // root, which sizes itself
    if (thumb) prepareThumb(host, payload);
    startRendered(host, payload);
    // a start that leaves nothing behind (its init threw on a hand-over) may
    // run again on the next render, which renders this markup afresh
    if (!host.firstElementChild) started.delete(host);
  }, [host, payload, thumb]);
  return markup;
}

/** Mounts `demo` into a React-rendered host while `active` (see HostMarkup);
    the markup to render comes back with it. */
export function useDemoMount(
  hostRef: React.RefObject<HTMLElement | null>,
  demo: DemoMeta | null,
  active = true,
  /** a thumb: the host is a fixed frame that shows the widget shrunk to fit */
  frame?: React.RefObject<HTMLElement | null>,
) {
  // the host is the ref's node; it is read here so the hooks can key on it
  // eslint-disable-next-line react-hooks/refs
  const host = hostRef.current;
  const markup = useHostMount(host, active ? demo : null, !!frame);
  // after the start, while the widget is designed-size: the thumb fits it
  // eslint-disable-next-line react-hooks/refs
  useThumb(frame ? host : null, frame?.current ?? null, markup);
  return markup;
}
