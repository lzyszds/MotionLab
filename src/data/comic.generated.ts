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
    "slug": "comic-06-stats-dial",
    "style": "comic",
    "pack": "comic",
    "vol": 10,
    "id": "stats-dial",
    "code": "K06",
    "num": "06",
    "name": "Pop Data Dial",
    "cn": "波普分段数据仪表",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与分页",
    "packLabel": "Pop Comic",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "layout",
      "data"
    ]
  },
  {
    "slug": "comic-07-upload-queue",
    "style": "comic",
    "pack": "comic",
    "vol": 10,
    "id": "upload-queue",
    "code": "K07",
    "num": "07",
    "name": "Cartoon Upload Queue",
    "cn": "卡通拖拽上传队列",
    "cat": "gallery",
    "type": "layout",
    "sectionLabel": "展示与流程",
    "packLabel": "Pop Comic",
    "tags": [
      "spring",
      "drag",
      "typing",
      "layout",
      "gallery"
    ]
  },
  {
    "slug": "comic-08-password-strength",
    "style": "comic",
    "pack": "comic",
    "vol": 10,
    "id": "password-strength",
    "code": "K08",
    "num": "08",
    "name": "Cartoon Password Meter",
    "cn": "卡通密码强度检测",
    "cat": "command",
    "type": "control",
    "sectionLabel": "表单与输入",
    "packLabel": "Pop Comic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "command"
    ]
  },
  {
    "slug": "comic-09-quest-wizard",
    "style": "comic",
    "pack": "comic",
    "vol": 10,
    "id": "quest-wizard",
    "code": "K09",
    "num": "09",
    "name": "Cartoon Quest Wizard",
    "cn": "卡通三步闯关向导",
    "cat": "gallery",
    "type": "layout",
    "sectionLabel": "展示与流程",
    "packLabel": "Pop Comic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "gallery"
    ]
  },
  {
    "slug": "comic-10-pop-accordion",
    "style": "comic",
    "pack": "comic",
    "vol": 10,
    "id": "pop-accordion",
    "code": "K10",
    "num": "10",
    "name": "Pop Accordion",
    "cn": "卡通波普手风琴",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "反馈与状态",
    "packLabel": "Pop Comic",
    "tags": [
      "spring",
      "typing",
      "stagger",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "comic-11-range-slider",
    "style": "comic",
    "pack": "comic",
    "vol": 10,
    "id": "range-slider",
    "code": "K11",
    "num": "11",
    "name": "Dual Range Slider",
    "cn": "卡通双滑块区间器",
    "cat": "command",
    "type": "control",
    "sectionLabel": "表单与输入",
    "packLabel": "Pop Comic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "command"
    ]
  },
  {
    "slug": "comic-12-comic-inbox",
    "style": "comic",
    "pack": "comic",
    "vol": 10,
    "id": "comic-inbox",
    "code": "K12",
    "num": "12",
    "name": "Cartoon Inbox",
    "cn": "卡通通知收件箱",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "反馈与状态",
    "packLabel": "Pop Comic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "comic-13-avatar-switcher",
    "style": "comic",
    "pack": "comic",
    "vol": 10,
    "id": "avatar-switcher",
    "code": "K13",
    "num": "13",
    "name": "Sticker Avatar Switcher",
    "cn": "卡通头像贴纸切换",
    "cat": "gallery",
    "type": "layout",
    "sectionLabel": "展示与流程",
    "packLabel": "Pop Comic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "gallery"
    ]
  },
  {
    "slug": "comic-14-rating-mood",
    "style": "comic",
    "pack": "comic",
    "vol": 10,
    "id": "rating-mood",
    "code": "K14",
    "num": "14",
    "name": "Rating & Mood Card",
    "cn": "卡通评分与心情卡",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "反馈与状态",
    "packLabel": "Pop Comic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "comic-15-banner",
    "style": "comic",
    "pack": "comic",
    "vol": 10,
    "id": "banner",
    "code": "K15",
    "num": "15",
    "name": "Pop Announcement Banner",
    "cn": "卡通公告横幅条",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "反馈与状态",
    "packLabel": "Pop Comic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "comic-16-sticker-tags",
    "style": "comic",
    "pack": "comic",
    "vol": 10,
    "id": "sticker-tags",
    "code": "K16",
    "num": "16",
    "name": "Sticker Tag Input",
    "cn": "卡通多选标签框",
    "cat": "command",
    "type": "control",
    "sectionLabel": "表单与输入",
    "packLabel": "Pop Comic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "command"
    ]
  },
  {
    "slug": "comic-17-block-pager",
    "style": "comic",
    "pack": "comic",
    "vol": 10,
    "id": "block-pager",
    "code": "K17",
    "num": "17",
    "name": "Block Pager",
    "cn": "卡通分页导航器",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与分页",
    "packLabel": "Pop Comic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "data"
    ]
  },
  {
    "slug": "comic-18-tree-nav",
    "style": "comic",
    "pack": "comic",
    "vol": 10,
    "id": "tree-nav",
    "code": "K18",
    "num": "18",
    "name": "Cartoon Tree Nav",
    "cn": "卡通树形目录导航",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与分页",
    "packLabel": "Pop Comic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "data"
    ]
  },
  {
    "slug": "comic-19-view-toggle",
    "style": "comic",
    "pack": "comic",
    "vol": 10,
    "id": "view-toggle",
    "code": "K19",
    "num": "19",
    "name": "Grid / List Toggle",
    "cn": "卡通网格列表切换",
    "cat": "gallery",
    "type": "layout",
    "sectionLabel": "展示与流程",
    "packLabel": "Pop Comic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "gallery"
    ]
  },
  {
    "slug": "comic-20-form-progress",
    "style": "comic",
    "pack": "comic",
    "vol": 10,
    "id": "form-progress",
    "code": "K20",
    "num": "20",
    "name": "Form Completion Bar",
    "cn": "卡通表单完成度条",
    "cat": "command",
    "type": "control",
    "sectionLabel": "表单与输入",
    "packLabel": "Pop Comic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "command"
    ]
  }
];

export const SECTIONS: DemoSection[] = [
  {
    "key": "comic-command",
    "name": "表单与输入",
    "cat": "command",
    "type": "control",
    "label": "表单与输入",
    "pack": "comic",
    "packLabel": "Pop Comic",
    "vol": 10,
    "count": 4,
    "desc": "密码强度、双滑块与多选标签",
    "slugs": [
      "comic-08-password-strength",
      "comic-11-range-slider",
      "comic-16-sticker-tags",
      "comic-20-form-progress"
    ]
  },
  {
    "key": "comic-data",
    "name": "数据与分页",
    "cat": "data",
    "type": "data",
    "label": "数据与分页",
    "pack": "comic",
    "packLabel": "Pop Comic",
    "vol": 10,
    "count": 3,
    "desc": "仪表、分页与目录树",
    "slugs": [
      "comic-06-stats-dial",
      "comic-17-block-pager",
      "comic-18-tree-nav"
    ]
  },
  {
    "key": "comic-feedback",
    "name": "反馈与状态",
    "cat": "feedback",
    "type": "feedback",
    "label": "反馈与状态",
    "pack": "comic",
    "packLabel": "Pop Comic",
    "vol": 10,
    "count": 4,
    "desc": "通知、横幅、评分与骨架",
    "slugs": [
      "comic-10-pop-accordion",
      "comic-12-comic-inbox",
      "comic-14-rating-mood",
      "comic-15-banner"
    ]
  },
  {
    "key": "comic-gallery",
    "name": "展示与流程",
    "cat": "gallery",
    "type": "layout",
    "label": "展示与流程",
    "pack": "comic",
    "packLabel": "Pop Comic",
    "vol": 10,
    "count": 4,
    "desc": "上传队列、向导、头像与视图切换",
    "slugs": [
      "comic-07-upload-queue",
      "comic-09-quest-wizard",
      "comic-13-avatar-switcher",
      "comic-19-view-toggle"
    ]
  }
];

export const DEMO_BY_SLUG: Record<string, DemoMeta> = Object.fromEntries(DEMOS.map((d) => [d.slug, d]));
