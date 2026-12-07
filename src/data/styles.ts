/* Design-family registry. Each family is an independent design language, not a
   re-skin of another: its components are designed per type within that family.
   The generated `demos.generated.ts` only holds the `studio` family; other
   families live in their own modules and are merged in `index.ts`. */

export const STYLE_KEYS = ['studio', 'macaron', 'ice', 'neu', 'geo', 'comic'] as const;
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
  neu: {
    key: 'neu',
    label: '陶瓷拟物',
    desc: '凹槽浮雕 · OLED 暗夜',
  },
  geo: {
    key: 'geo',
    label: '撞色几何',
    desc: '曜黑克莱因蓝 · 奶油黄',
  },
  comic: {
    key: 'comic',
    label: '波普漫画',
    desc: '粗黑描边 · 糖果撞色',
  },
};
