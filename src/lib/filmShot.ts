import type { DemoMeta } from '../data';
import { demoCssOf } from './runtime';

/* Snapshot of the stage's demo, kept for the active row's thumb. The image is
   rendered by the browser from the demo's own markup and CSS. */
export type FilmShot = { w: number; h: number; svg: string };

/** The snapshots are painted at about this size (px on the long side). */
const THUMB_PX = 300;
/** How much of the stage to paint around the root, per side (px). */
type FilmCrop = { top: number; right: number; bottom: number; left: number };

let shot: FilmShot | null = null;
const subs = new Set<() => void>();

export function publishFilmShot(next: FilmShot) {
  shot = next;
  for (const fn of subs) fn();
}

export function readFilmShot(): FilmShot | null {
  return shot;
}

export function subscribeFilmShot(fn: () => void) {
  subs.add(fn);
  return () => {
    subs.delete(fn);
  };
}

function buildSvg(root: HTMLElement, rules: string, crop: FilmCrop, scoped: boolean): string {
  const w = root.offsetWidth + crop.left + crop.right;
  const h = root.offsetHeight + crop.top + crop.bottom;
  // an external SVG must be well-formed: comments and a stray `</style>` would
  // end the style element early.
  // A bare declaration before the first rule makes the browser drop every
  // rule after it, so the font default goes on the frame element instead
  // The page's variables (fonts, text colour) are not in the image, and colours
  // baked into the copy's style attributes resolve against them: they are
  // pinned here, keyed like the rest so the demo's own rules still win.
  const base =
    scoped
      ? '[data-ice-preview]{--font-sans:ui-sans-serif,system-ui,sans-serif;--font-mono:ui-monospace,monospace;' +
        '--ink:#0f172a;--muted:#64748b;--subtle:#94a3b8;color:#0f172a}' +
        '[data-ice-preview] *{--font-sans:ui-sans-serif,system-ui,sans-serif;--font-mono:ui-monospace,monospace}'
      : '';
  const css = (base + (scoped ? scopedCss(rules) : rules)).replace(/<\/style/gi, '<\\/style');
  const rootCopy = root.cloneNode(true) as HTMLElement;
  for (const attr of ['data-demo-root', 'data-demo-slug', 'data-demo-static']) rootCopy.removeAttribute(attr);
  // keep the mount-time preview state (wide/full/centred) that the demo's CSS
  // and the live layout depend on
  if (scoped) rootCopy.setAttribute('data-ice-preview', '');
  if (root.dataset.iceWide !== undefined) rootCopy.setAttribute('data-ice-wide', '');
  if (root.dataset.iceFull !== undefined) rootCopy.setAttribute('data-ice-full', '');
  for (const field of Array.from(rootCopy.querySelectorAll('input, textarea, select'))) {
    // an external SVG is rejected outright if it contains form controls
    const box = document.createElement('span');
    if (field instanceof HTMLInputElement) box.textContent = field.value || field.placeholder || '';
    else if (field instanceof HTMLTextAreaElement) box.textContent = field.value || field.placeholder || '';
    // the copy keeps the field's own place in the layout, but as plain text
    box.setAttribute(
      'style',
      `${field.getAttribute('style') ?? ''};display:${
        (field as HTMLElement).offsetParent ? getComputedStyle(field).display : 'inline-block'
      };padding:3px 8px;border-radius:6px;background:rgba(255,255,255,.72);color:#334`,
    );
    field.replaceWith(box);
  }
  const doc = document.implementation.createHTMLDocument('');
  const frame = doc.createElement('div');
  frame.setAttribute('style', `width:${w}px;height:${h}px;overflow:hidden;position:relative;font-size:14px`);
  // the rules are serialized by importNode: inside the SVG document a live
  // <style>'s textContent is not exposed and its rules never apply
  const style = doc.createElement('style');
  style.appendChild(doc.createTextNode(css));
  const shift = doc.createElement('div');
  shift.setAttribute('style', `position:relative;top:${crop.top}px;left:${crop.left}px`);
  shift.appendChild(doc.importNode(rootCopy, true));
  frame.append(style, shift);
  // the view is scaled down a little on the <svg>, so Chrome paints the page
  // at (nearly) the size the thumb shows it: a foreignObject is barely legible
  // once a list thumb shrinks a full-scale paint. Scaled through the viewBox
  // rather than by a smaller layout, so the demo keeps its designed type size.
  const k = Math.min(1, THUMB_PX / w, THUMB_PX / h);
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" ' +
    `width="${Math.ceil(w * k)}" height="${Math.ceil(h * k)}" viewBox="0 0 ${w} ${h}">` +
    `<foreignObject x="0" y="0" width="${w}" height="${h}">` +
    // the XHTML document's namespace is declared once on its topmost element
    `<div xmlns="http://www.w3.org/1999/xhtml">${frame.outerHTML}</div>` +
    '</foreignObject></svg>'
  );
}

/** Scopes the ice payload's CSS for the snapshot. Ice rules are partly authored
    as plain classes (`.up-wrap`, `.badge`…), which only stay off other ice
    instances because those live in the page; inside the image's shadow-free
    document they are keyed to its root. Studio/macaron selectors are all
    `.stage.…`-prefixed and need no rewrite. */
function scopedCss(css: string): string {
  // The image has no `.stage`, so its rules are re-keyed to the root — and the
  // keyed copy must also outrank any `.stage`-prefixed rules, or e.g. the
  // `.stage .acc-q` text would stay at its unlit colour above the keyed ones.
  const keyed = (text: string) => {
    const sel = text.trim();
    if (!sel) return text;
    const parts = sel
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean);
    if (!parts.length) return text;
    const of = (part: string) => `[data-ice-preview] ${part.replace(/\.stage(?:\.style-[a-z]+)? ?/g, '')}`;
    return ` ${parts.map(of).join(', ')} `;
  };
  // only depth-0 preludes are selectors: a flat regex would also key the rules
  // inside a block (`@keyframes` steps, `@media` bodies), which breaks both
  const out: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < css.length; i++) {
    if (css[i] === '{') {
      const prelude = css.slice(start, i);
      out.push(depth === 0 ? keyed(prelude) : prelude, '{');
      depth++;
      start = i + 1;
    } else if (css[i] === '}') {
      out.push(css.slice(start, i), '}');
      depth = Math.max(depth - 1, 0);
      start = i + 1;
    }
  }
  out.push(css.slice(start));
  return out.join('');
}

/** Captures the stage's demo for the active row's thumb. Returns false while
    the mount is still read-only (the live demo is not inside the stage host),
    so callers re-capture once it has moved in. */
export function captureFilmShot(root: HTMLElement, stage: HTMLElement, demo: DemoMeta): boolean {
  const host = stage.querySelector<HTMLElement>('.ml-card-host');
  if (!host?.contains(root)) return false;
  const s = stage.getBoundingClientRect();
  const r = root.getBoundingClientRect();
  const w = Math.round(r.width);
  const h = Math.round(r.height);
  if (w < 8 || h < 8) return false;
  // the demo at the stage's centre, cropped to a square: the thumb is wider
  // than tall and the image fills it with `object-fit: cover`, so a square
  // crop keeps the text at its designed size instead of squeezing the stage's
  // full width into the thumb. The crop counts from the root; the thumb zooms
  // the image to its own edge (see SplitThumb), so cropping it away would only
  // cut the picture it wants to show.
  const side = Math.max(w, h);
  const pad = Math.min(Math.max(24, side * 0.06), Math.max(s.width, s.height) * 0.25);
  const box = Math.round(side + pad * 2);
  // the root's offset inside the stage, clamped so the crop stays inside it
  const x0 = Math.min(Math.max(s.left + s.width / 2 - r.width / 2 - r.left, 0), Math.max(s.width - box, 0));
  const y0 = Math.min(Math.max(s.top + s.height / 2 - r.height / 2 - r.top, 0), Math.max(s.height - box, 0));
  const crop: FilmCrop = {
    top: Math.floor(y0 + (box - h) / 2),
    left: Math.floor(x0 + (box - w) / 2),
    right: Math.ceil(box - (box - w) / 2 - w),
    bottom: Math.ceil(box - (box - h) / 2 - h),
  };
  const width = root.offsetWidth + crop.left + crop.right;
  const height = root.offsetHeight + crop.top + crop.bottom;
  // the rules are captured now: by the time a thumb's content loads (after an
  // unmount), the page may no longer have the demo's stylesheet to hand
  const rules = demoCssOf(demo).replace(/\/\*[\s\S]*?\*\//g, '');
  const svg = buildSvg(root, rules, crop, stage.classList.contains('style-ice'));
  publishFilmShot({ w: width, h: height, svg: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}` });
  return true;
}
