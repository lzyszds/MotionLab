/* Composition root for demo data. UI imports from here, never from the
   generated module directly, so new design families can be merged in.

   Metadata (names, tags, sections) is static and tiny; a demo's markup, CSS
   and init live in a per-family payload module that is fetched on demand by
   `runtime.ensureDemo`, so the first paint never downloads all three
   families' component sources. */

import {
  DEMOS as STUDIO_DEMOS,
  SECTIONS as STUDIO_SECTIONS,
  type DemoMeta,
  type DemoSection,
} from './demos.generated';
import { DEMOS as MACARON_DEMOS, SECTIONS as MACARON_SECTIONS } from './macaron.generated';
import { DEMOS as ICE_DEMOS, SECTIONS as ICE_SECTIONS } from './ice.generated';
import { DEMOS as NEU_DEMOS, SECTIONS as NEU_SECTIONS } from './neu.generated';
import { DEMOS as GEO_DEMOS, SECTIONS as GEO_SECTIONS } from './geo.generated';
import { DEMOS as COMIC_DEMOS, SECTIONS as COMIC_SECTIONS } from './comic.generated';
import { STYLE_KEYS, type StyleKey } from './styles';

export type { Demo, DemoInit, DemoMeta, DemoPayload, DemoSection, DemoType } from './demos.generated';
export type { StyleKey, StyleMeta } from './styles';
import { STYLES } from './styles';
export { STYLES };

export const ALL_DEMOS: DemoMeta[] = [...STUDIO_DEMOS, ...MACARON_DEMOS, ...ICE_DEMOS, ...NEU_DEMOS, ...GEO_DEMOS, ...COMIC_DEMOS];

export const DEMO_BY_SLUG: Record<string, DemoMeta> = Object.fromEntries(ALL_DEMOS.map((d) => [d.slug, d]));

const SECTIONS_BY_STYLE: Record<StyleKey, DemoSection[]> = {
  studio: STUDIO_SECTIONS,
  macaron: MACARON_SECTIONS,
  ice: ICE_SECTIONS,
  neu: NEU_SECTIONS,
  geo: GEO_SECTIONS,
  comic: COMIC_SECTIONS,
};

const DEMOS_BY_STYLE: Record<StyleKey, DemoMeta[]> = {
  studio: STUDIO_DEMOS,
  macaron: MACARON_DEMOS,
  ice: ICE_DEMOS,
  neu: NEU_DEMOS,
  geo: GEO_DEMOS,
  comic: COMIC_DEMOS,
};

export function demosOfStyle(style: StyleKey): DemoMeta[] {
  return DEMOS_BY_STYLE[style];
}

export function sectionsOfStyle(style: StyleKey): DemoSection[] {
  return SECTIONS_BY_STYLE[style];
}

/** Types that actually have components in a family — used to hide empty groups. */
export function typesOfStyle(style: StyleKey): string[] {
  return [...new Set(sectionsOfStyle(style).map((s) => s.type))];
}

export function countOfStyle(style: StyleKey): number {
  return demosOfStyle(style).length;
}

export function styleLabel(style: StyleKey): string {
  return STYLES[style].label;
}

/* Search helpers: the haystack is built once per demo and reused for every
   keystroke, so filtering only pays for `includes` on the deferred query. */
const SEARCH_TEXT = new WeakMap<DemoMeta, string>();

export function searchText(demo: DemoMeta): string {
  let text = SEARCH_TEXT.get(demo);
  if (text === undefined) {
    text = `${demo.name} ${demo.cn} ${demo.cat} ${demo.code} ${demo.tags.join(' ')}`.toLowerCase();
    SEARCH_TEXT.set(demo, text);
  }
  return text;
}

export { STYLE_KEYS };
