import type { DemoMeta } from '../data';
import { demoCssOf, exposeDemoCss, loadPayload, rootOfRendered } from './runtime';

/* Static snapshot of a demo for the list view's thumbnails: the demo's markup
   and CSS painted at its designed size, kept for every row of that demo.
   Rendering the widget at its designed size and shrinking it to the thumb is
   what keeps its proportions; but a live preview's size depends on the
   moment its content lands and the browser's layout state, so the same
   widget draws at a different size on some rows. A snapshot is painted once
   and scaled, so every row shows the same, correctly centred picture. */

export type ListShot = { w: number; h: number; svg: string; scale: number };

/** The thumbnails' inner height (see `.mlist-live` in app.css). */
const FRAME = 84;
/** The paint size on the long side: enough for a crisp 3x thumbnail. */
const PAINT = 300;

const shots = new Map<string, ListShot>();
const pending = new Map<string, Promise<ListShot | null>>();

export function listShotOf(meta: DemoMeta): ListShot | null {
  return shots.get(meta.slug) ?? null;
}

/** Paints (once) the demo's markup without running it. The CSS has to be in
    the page already (the list exposes it), or nothing would style it. */
export function loadListShot(meta: DemoMeta): Promise<ListShot | null> {
  const ready = shots.get(meta.slug);
  if (ready) return Promise.resolve(ready);
  const inflight = pending.get(meta.slug);
  if (inflight) return inflight;
  const paint = Promise.all([loadPayload(meta), document.fonts.ready]).then(([payload]) => {
    exposeDemoCss([meta]);
    const css = demoCssOf(meta);
    // laid out off-screen at a fixed stage size: the widget must resolve the
    // same size it does on the app's stage (its rules key off `.stage style-x`)
    const host = document.createElement('div');
    host.className = `stage mstage style-${meta.style}`;
    host.style.cssText = 'position:absolute;left:-10000px;top:0;width:360px;height:240px;display:grid;place-items:center;overflow:hidden;font-family:ui-sans-serif,system-ui,sans-serif';
    host.innerHTML = payload.html;
    document.body.appendChild(host);
    const root = rootOfRendered(host);
    if (!root) {
      host.remove();
      return null;
    }
    for (const overlay of root.querySelectorAll(':scope > .dialog-backdrop, :scope > .drawer-backdrop, :scope > .toast-deck')) {
      overlay.setAttribute('style', 'display:none');
    }
    // the widget's own box plus a thin frame, on the demo's canvas
    const base = getComputedStyle(host);
    const w = Math.min(Math.ceil(root.offsetWidth) + 24, 360);
    const h = Math.min(Math.ceil(root.offsetHeight) + 24, 240);
    if (w < 2 || h < 2) {
      host.remove();
      return null;
    }
    const shotRoot = `<div class="stage mstage style-${meta.style} split-thumb-mini-root" style="width:${w}px;height:${h}px;background:${base.getPropertyValue('--s-bg') || 'transparent'};display:grid;place-items:center">${root.outerHTML}</div>`;
    // the markup is serialized through the XML DOM: HTML permits void
    // elements without a close tag, an SVG image does not. Doing it now also
    // keeps the demo's own markup out of any escaping concerns.
    const xml = new XMLSerializer();
    const shotMarkup = xml
      .serializeToString(new DOMParser().parseFromString(`<body>${shotRoot}</body>`, 'text/html'))
      .replace(/^<body[^>]*>|<\/body>$/g, '')
      .replace(/(<(?:input|br|hr|img|meta|link|source|col|area|base|embed|param|track|wbr)\b[^>]*?)(?<!\/)>/gi, '$1/>');
    const paint_ = Math.min(1, PAINT / Math.max(w, h));
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(w * paint_)}" height="${Math.ceil(h * paint_)}" ` +
      `viewBox="0 0 ${w} ${h}"><foreignObject x="0" y="0" width="${w}" height="${h}">` +
      `<div xmlns="http://www.w3.org/1999/xhtml" style="width:${w}px;height:${h}px;overflow:hidden;font-family:ui-sans-serif,system-ui,sans-serif">` +
      // an SVG image is parsed as XML: a bare `&` in a comment makes it
      // invalid, and the image then never paints
      `<style>${css.replace(/&/g, '&amp;').replace(/<\/style/gi, '<\\/style')}</style>${shotMarkup}</div>` +
      '</foreignObject></svg>';
    host.remove();
    const shot: ListShot = {
      w,
      h,
      scale: Math.min(1, FRAME / h, 160 / w),
      svg: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
    };
    shots.set(meta.slug, shot);
    return shot;
  });
  pending.set(meta.slug, paint);
  return paint;
}
