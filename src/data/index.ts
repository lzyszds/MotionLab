/* Composition root for demo data. UI imports from here, never from the
   generated module directly, so new design families can be merged in. */

import {
  DEMOS as STUDIO_DEMOS,
  SECTIONS as STUDIO_SECTIONS,
  DEMO_BY_SLUG as STUDIO_BY_SLUG,
  type Demo,
  type DemoSection,
} from './demos.generated';
import { DEMOS as MACARON_DEMOS, SECTIONS as MACARON_SECTIONS } from './macaron.generated';
import { DEMOS as ICE_DEMOS, SECTIONS as ICE_SECTIONS } from './ice.generated';
import { STYLE_KEYS, type StyleKey } from './styles';

export type { Demo, DemoSection, DemoType } from './demos.generated';
export type { StyleKey, StyleMeta } from './styles';
export { STYLES } from './styles';

export const ALL_DEMOS: Demo[] = [...STUDIO_DEMOS, ...MACARON_DEMOS, ...ICE_DEMOS];

export const DEMO_BY_SLUG: Record<string, Demo> = {
  ...STUDIO_BY_SLUG,
  ...Object.fromEntries(MACARON_DEMOS.map((d) => [d.slug, d])),
  ...Object.fromEntries(ICE_DEMOS.map((d) => [d.slug, d])),
};

const SECTIONS_BY_STYLE: Record<StyleKey, DemoSection[]> = {
  studio: STUDIO_SECTIONS,
  macaron: MACARON_SECTIONS,
  ice: ICE_SECTIONS,
};

const DEMOS_BY_STYLE: Record<StyleKey, Demo[]> = {
  studio: STUDIO_DEMOS,
  macaron: MACARON_DEMOS,
  ice: ICE_DEMOS,
};

export function demosOfStyle(style: StyleKey): Demo[] {
  return DEMOS_BY_STYLE[style];
}

export function sectionsOfStyle(style: StyleKey): DemoSection[] {
  return SECTIONS_BY_STYLE[style];
}

/** Types that actually have components in a family — used to hide empty groups. */
export function typesOfStyle(style: StyleKey): string[] {
  return [...new Set(sectionsOfStyle(style).map((s) => s.type))];
}

/** A family with no components yet still needs a nav entry; slug ids are stable. */
export function getDemo(slug: string): Demo | undefined {
  return DEMO_BY_SLUG[slug];
}

export function countOfStyle(style: StyleKey): number {
  return demosOfStyle(style).length;
}

/* Search helpers: the haystack is built once per demo and reused for every
   keystroke, so filtering only pays for `includes` on the deferred query. */
const SEARCH_TEXT = new WeakMap<Demo, string>();

export function searchText(demo: Demo): string {
  let text = SEARCH_TEXT.get(demo);
  if (text === undefined) {
    text = `${demo.name} ${demo.cn} ${demo.cat} ${demo.code} ${demo.tags.join(' ')}`.toLowerCase();
    SEARCH_TEXT.set(demo, text);
  }
  return text;
}

export { STYLE_KEYS };
