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

// Each family's sheet, as a small chunk of its own: it is fetched and injected
// before the family's large payload chunk, so the rules are in place well
// before any markup that reads them.
const FAMILY_SHEET: Record<StyleKey, () => Promise<{ default: string }>> = {
  studio: () => import('../data/demos.sheet'),
  macaron: () => import('../data/macaron.sheet'),
  ice: () => import('../data/ice.sheet'),
  neu: () => import('../data/neu.sheet'),
  geo: () => import('../data/geo.sheet'),
  comic: () => import('../data/comic.sheet'),
};

const payloadPromises = new Map<string, Promise<DemoPayload>>();
const payloadCache = new Map<string, DemoPayload>();

/** The demo's payload, fetching (once) the chunk of the demo's family. Its
    family's sheet is injected first (see FAMILY_SHEET). */
export function loadPayload(meta: DemoMeta): Promise<DemoPayload> {
  let p = payloadPromises.get(meta.slug);
  if (p) return p;
  const style = meta.style;
  let family = familyLoads.get(style);
  if (!family) {
    family = FAMILY_SHEET[style]().then((sheet) => {
      // its rules are keyed to `.stage.style-<family>`: no other family can
      // reach them
      injectFamilySheet(style, sheet.default);
      return FAMILY_PAYLOAD[style]();
    });
    familyLoads.set(style, family);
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

// The payload a host starts: what it starts with, plus the demo it belongs to.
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

/* --- CSS injection: one sheet per family, injected once ------------------ */

/* Each family ships its whole stylesheet as a small `.sheet` chunk: every
   selector is keyed to `.stage.style-<family>`, every class and animation name
   carries the family's prefix. Injecting the family once is enough for every
   demo of it, and two families never compete for the same rule. */
const injectedFamily = new Set<StyleKey>();

/** The family's stylesheet (its own small chunk carries all of it). */
export function injectFamilySheet(style: StyleKey, sheet: string) {
  if (!sheet) return;
  // the page is the record, not this module: a dev reload re-runs the module
  // with its set empty while the old sheets are still in the document
  injectedFamily.add(style);
  if (document.querySelector(`style[data-motion-css="${style}"]`)) return;
  const el = document.createElement('style');
  el.dataset.motionCss = style;
  el.textContent = sheet;
  document.head.appendChild(el);
}

/** A demo's markup leans on the app's utilities as much as on its family
    sheet: the utilities' rules are already in the page from the start. */
function injectDemoCss(payload: MountedPayload) {
  if (!injectedFamily.has(payload.style)) injectFamilySheet(payload.style, '');
}

/** Source shown/copied in the UI: a named `init(root)` the caller invokes. */
export function demoInitSource(demo: Demo): string {
  return `${demo.init}\n\n// usage\nconst root = document.querySelector('.stage');\ninit(root);`;
}

/** Runs the demo in a host holding its markup. Many inits replace the host's
    content themselves (`root.innerHTML = …`): the root is tagged after the
    init, since that element is the final one. The init starts at the host
    itself, whose query gets the demo's own markup: a copy sharing the
    document cannot answer a lookup meant for this one. */
function startRendered(host: HTMLElement, payload: MountedPayload): boolean {
  injectDemoCss(payload);
  let ok = true;
  try {
    compile(payload)(toastBridge)(host);
  } catch (err) {
    ok = false;
    console.error('[MotionLab] failed to mount', payload.slug, err);
  }
  const root = host.firstElementChild;
  if (root instanceof HTMLElement) root.setAttribute('data-demo-root', '');
  applyIcePreview(host, payload);
  return ok;
}

/* Starts that have run in a host, per demo: the markup is written once, and
   the start must not run twice in it. Cleared when the host changes demo, and
   when a start leaves the host empty (the next render of the demo runs it
   again instead of the card showing nothing). */
const started = new WeakMap<HTMLElement, string>();

/* A started root is the demo's own DOM, not React's: many inits rewrite it in
   place (`root.replaceChildren(…)`, `root.textContent = …`). A host therefore
   renders no children of its own — React only holds the empty string it was
   mounted with — and the start writes the markup here, writing it rather than
   handing React a node that an init would then replace. */
function writeInto(host: HTMLElement, payload: MountedPayload): boolean {
  // the rules go in before the markup does: a host that is already visible
  // would otherwise paint the demo's bare native controls for a frame
  injectDemoCss(payload);
  host.innerHTML = payload.html;
  return startRendered(host, payload);
}

/** Writes `demo`'s markup into its host and runs the demo once it is there. */
function useHostMount(host: HTMLElement | null, meta: DemoMeta | null) {
  const slug = meta?.slug ?? null;
  // the payload (CSS and init) arrives with the family chunk; the markup it
  // carries is what the start runs in
  const [state, setState] = useState<{ slug: string | null; payload: MountedPayload | null }>(() => {
    const found = meta ? payloadCache.get(meta.slug) : undefined;
    const payload = found && meta ? { ...found, slug: meta.slug, style: meta.style } : null;
    return { slug, payload };
  });
  // a host reused for another demo starts nothing from the previous one
  const reset = state.slug !== slug;
  if (reset) setState({ slug, payload: null });
  useEffect(() => {
    if (!meta) return;
    let alive = true;
    void loadPayload(meta).then(
      (payload) => {
        if (alive) setState({ slug: meta.slug, payload: { ...payload, slug: meta.slug, style: meta.style } });
      },
      (err) => console.error('[MotionLab] payload failed', meta.slug, err),
    );
    return () => {
      alive = false;
    };
  }, [meta, reset]);
  const payload = reset ? null : state.payload;
  const mounted = !!host && !!payload;
  useEffect(() => {
    if (!host || !payload) return;
    if (started.get(host) === payload.slug) return;
    started.set(host, payload.slug);
    // a start that throws did not leave a working demo behind: the markup it
    // already wrote stays, and the next render starts the demo again
    if (!writeInto(host, payload)) started.delete(host);
  }, [host, payload]);
  return mounted;
}

/** Mounts `demo` into a host while `active`; true once its markup has landed.
    The host must render no children of its own (see `writeInto`). */
export function useDemoMount(hostRef: React.RefObject<HTMLElement | null>, demo: DemoMeta | null, active = true) {
  // the host is the ref's node; it is read here so the hook can key on it
  // eslint-disable-next-line react-hooks/refs
  const host = hostRef.current;
  return useHostMount(host, active ? demo : null);
}
