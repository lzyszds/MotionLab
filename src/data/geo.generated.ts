// AUTO-GENERATED from references/motion-studio-tactile*.html via scripts/extract-demos.mjs
// Do not edit by hand. Run: pnpm data
/* eslint-disable */
import type { StyleKey } from './styles';

export type DemoType =
  | 'feedback' | 'nav' | 'form' | 'data'
  | 'ai' | 'control' | 'layout'
  | 'picker' | 'pocket' | 'sticker' | 'tactile' | 'ui';

/** Everything the listing needs. The component's own markup, CSS and init
    live in the family's payload (fetched on demand via runtime.ensureDemo). */
export interface DemoMeta {
  slug: string;
  style: StyleKey;
  pack: string;
  vol: number;
  id: string;
  code: string;
  num: string;
  name: string;
  cn: string;
  cat: string;
  type: DemoType;
  sectionLabel: string;
  packLabel: string;
  tags: string[];
}

export interface DemoPayload {
  html: string;
  /** the demo's slice of the family sheet (scoped rules, snapshots) */
  css: string;
  /** the demo's own CSS as written, class names unprefixed (the CSS tab) */
  cssSrc: string;
  init: string;
}

/** Compiled init: receives the mount host, scoped by the runtime. */
export type DemoInit = (root: Element) => void;

/** Metadata joined with its payload — what the detail sheet and exports use. */
export interface Demo extends DemoMeta, DemoPayload {}

export interface DemoSection {
  key: string;
  name: string;
  cat: string;
  type: DemoType;
  label: string;
  pack: string;
  packLabel: string;
  vol: number;
  count: number;
  desc: string;
  slugs: string[];
}

export const DEMOS: DemoMeta[] = [
  {
    "slug": "geo-06-command-palette",
    "style": "geo",
    "pack": "geo",
    "vol": 9,
    "id": "command-palette",
    "code": "G06",
    "num": "06",
    "name": "Contrast Command Palette",
    "cn": "撞色全局指令面板",
    "cat": "command",
    "type": "control",
    "sectionLabel": "指令与导航",
    "packLabel": "Geo Contrast",
    "tags": [
      "spring",
      "typing",
      "layout",
      "command"
    ]
  },
  {
    "slug": "geo-07-pricing",
    "style": "geo",
    "pack": "geo",
    "vol": 9,
    "id": "pricing",
    "code": "G07",
    "num": "07",
    "name": "Contrast Pricing Cards",
    "cn": "撞色月付/年付价格卡",
    "cat": "commerce",
    "type": "pocket",
    "sectionLabel": "价格与表单",
    "packLabel": "Geo Contrast",
    "tags": [
      "spring",
      "typing",
      "layout",
      "commerce"
    ]
  },
  {
    "slug": "geo-08-sort-table",
    "style": "geo",
    "pack": "geo",
    "vol": 9,
    "id": "sort-table",
    "code": "G08",
    "num": "08",
    "name": "Contrast Sort Table",
    "cn": "撞色排序与批量表格",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与表格",
    "packLabel": "Geo Contrast",
    "tags": [
      "spring",
      "typing",
      "layout",
      "data"
    ]
  },
  {
    "slug": "geo-09-date-range",
    "style": "geo",
    "pack": "geo",
    "vol": 9,
    "id": "date-range",
    "code": "G09",
    "num": "09",
    "name": "Contrast Date Range",
    "cn": "撞色日期范围日历",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与表格",
    "packLabel": "Geo Contrast",
    "tags": [
      "spring",
      "typing",
      "layout",
      "data"
    ]
  },
  {
    "slug": "geo-10-multi-step-wizard",
    "style": "geo",
    "pack": "geo",
    "vol": 9,
    "id": "multi-step-wizard",
    "code": "G10",
    "num": "10",
    "name": "Color Shift Wizard",
    "cn": "变色多步引导向导",
    "cat": "commerce",
    "type": "pocket",
    "sectionLabel": "价格与表单",
    "packLabel": "Geo Contrast",
    "tags": [
      "spring",
      "typing",
      "layout",
      "commerce"
    ]
  },
  {
    "slug": "geo-11-banner-stack",
    "style": "geo",
    "pack": "geo",
    "vol": 9,
    "id": "banner-stack",
    "code": "G11",
    "num": "11",
    "name": "Contrast Banner Stack",
    "cn": "撞色通知横幅堆栈",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "反馈与内容",
    "packLabel": "Geo Contrast",
    "tags": [
      "spring",
      "typing",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "geo-12-tag-builder",
    "style": "geo",
    "pack": "geo",
    "vol": 9,
    "id": "tag-builder",
    "code": "G12",
    "num": "12",
    "name": "Contrast Tag Builder",
    "cn": "撞色多标签构造器",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "反馈与内容",
    "packLabel": "Geo Contrast",
    "tags": [
      "spring",
      "typing",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "geo-13-inline-task",
    "style": "geo",
    "pack": "geo",
    "vol": 9,
    "id": "inline-task",
    "code": "G13",
    "num": "13",
    "name": "Inline Task Editor",
    "cn": "撞色任务行内编辑卡",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与表格",
    "packLabel": "Geo Contrast",
    "tags": [
      "spring",
      "typing",
      "layout",
      "data"
    ]
  },
  {
    "slug": "geo-14-quota-gauge",
    "style": "geo",
    "pack": "geo",
    "vol": 9,
    "id": "quota-gauge",
    "code": "G14",
    "num": "14",
    "name": "Quota Threshold Board",
    "cn": "撞色额度阈值看板",
    "cat": "commerce",
    "type": "pocket",
    "sectionLabel": "价格与表单",
    "packLabel": "Geo Contrast",
    "tags": [
      "spring",
      "typing",
      "layout",
      "commerce"
    ]
  },
  {
    "slug": "geo-15-geo-accordion",
    "style": "geo",
    "pack": "geo",
    "vol": 9,
    "id": "geo-accordion",
    "code": "G15",
    "num": "15",
    "name": "Contrast Accordion",
    "cn": "撞色折叠手风琴",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "反馈与内容",
    "packLabel": "Geo Contrast",
    "tags": [
      "spring",
      "typing",
      "stagger",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "geo-16-geo-pager",
    "style": "geo",
    "pack": "geo",
    "vol": 9,
    "id": "geo-pager",
    "code": "G16",
    "num": "16",
    "name": "Contrast Pager",
    "cn": "撞色分页导航器",
    "cat": "command",
    "type": "control",
    "sectionLabel": "指令与导航",
    "packLabel": "Geo Contrast",
    "tags": [
      "spring",
      "typing",
      "layout",
      "command"
    ]
  },
  {
    "slug": "geo-17-code-tabs",
    "style": "geo",
    "pack": "geo",
    "vol": 9,
    "id": "code-tabs",
    "code": "G17",
    "num": "17",
    "name": "Multilingual Code Tabs",
    "cn": "撞色多语言代码块",
    "cat": "command",
    "type": "control",
    "sectionLabel": "指令与导航",
    "packLabel": "Geo Contrast",
    "tags": [
      "spring",
      "typing",
      "layout",
      "command"
    ]
  },
  {
    "slug": "geo-18-avatar-card",
    "style": "geo",
    "pack": "geo",
    "vol": 9,
    "id": "avatar-card",
    "code": "G18",
    "num": "18",
    "name": "Team Avatar Card",
    "cn": "撞色团队头像名片",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "反馈与内容",
    "packLabel": "Geo Contrast",
    "tags": [
      "spring",
      "typing",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "geo-19-skeleton-morph",
    "style": "geo",
    "pack": "geo",
    "vol": 9,
    "id": "skeleton-morph",
    "code": "G19",
    "num": "19",
    "name": "Contrast Skeleton Morph",
    "cn": "撞色骨架屏平滑过渡",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "反馈与内容",
    "packLabel": "Geo Contrast",
    "tags": [
      "spring",
      "typing",
      "morph",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "geo-20-undo-list",
    "style": "geo",
    "pack": "geo",
    "vol": 9,
    "id": "undo-list",
    "code": "G20",
    "num": "20",
    "name": "Elastic Undo List",
    "cn": "撞色弹性撤销清单",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与表格",
    "packLabel": "Geo Contrast",
    "tags": [
      "spring",
      "typing",
      "layout",
      "data"
    ]
  }
];

export const SECTIONS: DemoSection[] = [
  {
    "key": "geo-command",
    "name": "指令与导航",
    "cat": "command",
    "type": "control",
    "label": "指令与导航",
    "pack": "geo",
    "packLabel": "Geo Contrast",
    "vol": 9,
    "count": 3,
    "desc": "曜黑指令面板、分页与多语言代码",
    "slugs": [
      "geo-06-command-palette",
      "geo-16-geo-pager",
      "geo-17-code-tabs"
    ]
  },
  {
    "key": "geo-commerce",
    "name": "价格与表单",
    "cat": "commerce",
    "type": "pocket",
    "label": "价格与表单",
    "pack": "geo",
    "packLabel": "Geo Contrast",
    "vol": 9,
    "count": 3,
    "desc": "定价切换、额度看板与多步向导",
    "slugs": [
      "geo-07-pricing",
      "geo-10-multi-step-wizard",
      "geo-14-quota-gauge"
    ]
  },
  {
    "key": "geo-data",
    "name": "数据与表格",
    "cat": "data",
    "type": "data",
    "label": "数据与表格",
    "pack": "geo",
    "packLabel": "Geo Contrast",
    "vol": 9,
    "count": 4,
    "desc": "状态筛选、批量操作与日期区间",
    "slugs": [
      "geo-08-sort-table",
      "geo-09-date-range",
      "geo-13-inline-task",
      "geo-20-undo-list"
    ]
  },
  {
    "key": "geo-feedback",
    "name": "反馈与内容",
    "cat": "feedback",
    "type": "feedback",
    "label": "反馈与内容",
    "pack": "geo",
    "packLabel": "Geo Contrast",
    "vol": 9,
    "count": 5,
    "desc": "横幅堆栈、通知、手风琴与骨架",
    "slugs": [
      "geo-11-banner-stack",
      "geo-12-tag-builder",
      "geo-15-geo-accordion",
      "geo-18-avatar-card",
      "geo-19-skeleton-morph"
    ]
  }
];

export const DEMO_BY_SLUG: Record<string, DemoMeta> = Object.fromEntries(DEMOS.map((d) => [d.slug, d]));
