/* Design-family registry. Each family is an independent design language, not a
   re-skin of another: its components are designed per type within that family.
   The generated `demos.generated.ts` only holds the `studio` family; other
   families live in their own modules and are merged in `index.ts`. */

export const STYLE_KEYS = ['studio', 'macaron', 'ice'] as const;
export type StyleKey = (typeof STYLE_KEYS)[number];

export interface StyleMeta {
  key: StyleKey;
  label: string;
  desc: string;
}

export const STYLES: Record<StyleKey, StyleMeta> = {
  studio: {
    key: 'studio',
    label: 'Studio',
    desc: '黑白高定 · 墨与纸',
  },
  macaron: {
    key: 'macaron',
    label: '马卡龙毛玻璃',
    desc: '柔光糖彩 · 磨砂玻璃',
  },
  ice: {
    key: 'ice',
    label: '冰蓝瑞士玻璃',
    desc: '冰蓝液态 · 光学玻璃',
  },
};
