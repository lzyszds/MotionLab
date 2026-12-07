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

function compile(meta: DemoMeta, payload: DemoPayload): (toast: ToastFn) => InitFn {
  const cached = compiled.get(meta.slug);
  if (cached) return cached;
  // Accept both stored forms: method shorthand `init(root) {…}` (generated from
  // the HTML sources) and declaration `function init(root) {…}` (split records).
  const decl = /^[\s\S]{0,20}\bfunction\s+init\s*\(/.test(payload.init);
  const src = decl ? payload.init + '\nreturn init;' : 'const __demo = {\n' + payload.init + '\n};\nreturn __demo.init;';
  const factory = new Function(
    'toast',
    '\n"use strict";\n' + src,
  ) as (toast: ToastFn) => InitFn;
  compiled.set(meta.slug, factory);
  return factory;
}

/* --- CSS injection: each demo's scoped rules + the file's keyframes, once --- */

const injectedCss = new Map<string, string>();
/* Every demo's rules are prefixed with its stage (`.stage.style-x`), except a
   family prelude that may open with `:root`/`*`/`body` defaults — as a live
   rule those would leak onto the app. A `body` rule is re-keyed to the stage
   so it still reaches the demo's `body` copy in its markup. */
function scopedRules(meta: DemoMeta, css: string) {
  return css.replace(/(^|\})\s*(body)\s*(?=[,{])/g, `$1 .stage.style-${meta.style} body`);
}
/** Injects a demo's CSS now (its payload must be loaded). */
export function injectDemoCss(meta: DemoMeta, payload: DemoPayload) {
  if (injectedCss.has(meta.slug) || !payload.css) return;
  injectedCss.set(meta.slug, payload.css);
  const style = document.createElement('style');
  style.dataset.motionCss = meta.slug;
  style.textContent = scopedRules(meta, payload.css);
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

/** Runs the demo in a host that renders its markup (see HostMarkup). Many
    inits replace the host's content themselves (`root.innerHTML = …`): the
    root is tagged after the init, since that element is the final one. */
function startRendered(host: HTMLElement, meta: DemoMeta, payload: DemoPayload) {
  injectDemoCss(meta, payload);
  try {
    compile(meta, payload)(toastBridge)(host);
  } catch (err) {
    console.error('[MotionLab] failed to mount', meta.slug, err);
  }
  const root = host.firstElementChild;
  if (root instanceof HTMLElement) root.setAttribute('data-demo-root', '');
  applyIcePreview(host, meta);
}

/** Renders `demo`'s markup in its host and runs the demo once it is there
    (see HostMarkup); `mountKey` re-runs both on a fresh DOM. */
export function useHostMount(host: HTMLElement | null, meta: DemoMeta | null, mountKey = 0) {
  // the markup arrives with the family payload; the host re-renders for it
  const [markup, setMarkup] = useState<HostMarkup | null>(() => {
    const payload = meta && payloadCache.get(meta.slug);
    return payload ? hostMarkupOf(payload.html) : null;
  });
  useEffect(() => {
    if (!meta) return;
    let alive = true;
    void loadPayload(meta).then(
      (payload) => {
        if (alive) setMarkup(hostMarkupOf(payload.html));
      },
      (err) => console.error('[MotionLab] payload failed', meta.slug, err),
    );
    return () => {
      alive = false;
    };
  }, [meta]);
  useEffect(() => {
    if (!host || !meta) return;
    void loadPayload(meta).then(
      (payload) => {
        // the host's root arrives with its rendering, a frame later at most
        const ready = () => {
          if (!host.isConnected || pending.get(host) !== ready) return;
          if (host.firstElementChild) startRendered(host, meta, payload);
          else setTimeout(ready, 16);
        };
        pending.set(host, ready);
        ready();
      },
      (err) => console.error('[MotionLab] payload failed', meta.slug, err),
    );
    return () => {
      pending.delete(host);
    };
  }, [host, meta, mountKey, markup]);
  return markup;
}

/* The start waiting on a host's rendering, so a replaced host's start can tell
   it was abandoned (the payload may land after the host was re-rendered). */
const pending = new WeakMap<HTMLElement, () => void>();

/* A host renders its markup from React; re-running means rendering it afresh
   (a new DOM and a fresh init), which `useHostMount`'s mountKey does. */

/** Mounts `demo` into a React-rendered host while `active` (see HostMarkup). */
export function useDemoMount(hostRef: React.RefObject<HTMLElement | null>, demo: DemoMeta | null, mountKey = 0, active = true) {
  // the host is the ref's node; it is read here so the hook can key on it
  // eslint-disable-next-line react-hooks/refs
  const host = hostRef.current;
  return useHostMount(host, active ? demo : null, mountKey);
}
