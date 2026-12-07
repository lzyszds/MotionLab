import type { DemoMeta } from '../../data';

/* =========================================================================
   Ice preview policies — the large master-detail stage gives each component a
   roomier canvas instead of scaling it up. Type stays at the designed size
   (ice body is 14px); the component root is simply allowed to grow to a grand
   width. Only slugs listed here have a rule in preview-policies.css.
   ========================================================================= */

/** Roots that grow on the large stage (widths live in preview-policies.css). */
export const ICE_WIDEN: ReadonlySet<string> = new Set([
  'ice-02-segmented-tabs',
  'ice-03-liquid-dropzone',
  'ice-07-pricing-cards',
  'ice-12-wizard',
  'ice-13-accordion',
  'ice-16-breadcrumb',
  'ice-25-shortcuts',
  'ice-27-uptime',
  'ice-28-skeleton-morph',
  'ice-29-tree-nav',
]);

/** A small lift so an intrinsic widget isn't cramped in the large stage. */
export const ICE_LIFT: ReadonlySet<string> = new Set(['ice-19-inbox']);

/** Applies the policy to the root of `host` when `host` is the large split
    stage — gallery cards and the detail sheet keep their designed size. The
    root is the first child; fixed overlays are siblings and stay untouched. */
export function applyIcePreview(host: HTMLElement, demo: Pick<DemoMeta, 'style' | 'slug'>) {
  if (demo.style !== 'ice' || !host.closest('.split-stage')) return;
  const root = host.firstElementChild;
  if (!(root instanceof HTMLElement)) return;
  if (ICE_WIDEN.has(demo.slug)) root.dataset.iceWide = '';
  else if (ICE_LIFT.has(demo.slug)) root.dataset.iceLift = '';
}
