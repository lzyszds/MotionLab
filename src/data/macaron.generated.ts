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
    "slug": "tactile-01-frosted-pocket-card",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "frosted-pocket-card",
    "code": "T01",
    "num": "01",
    "name": "Frosted Pocket Card",
    "cn": "磨砂半透明插袋抽拉卡",
    "cat": "pocket",
    "type": "pocket",
    "sectionLabel": "磨砂插袋",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "pocket"
    ]
  },
  {
    "slug": "tactile-02-pocket-stack",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "pocket-stack",
    "code": "T02",
    "num": "02",
    "name": "Inspiration Pocket Stack",
    "cn": "多卡马卡龙磨砂灵感袋",
    "cat": "pocket",
    "type": "pocket",
    "sectionLabel": "磨砂插袋",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "pocket"
    ]
  },
  {
    "slug": "tactile-03-ticket-pocket",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "ticket-pocket",
    "code": "T03",
    "num": "03",
    "name": "Peeking Ticket Pocket",
    "cn": "磨砂票据插袋抽拉核销",
    "cat": "pocket",
    "type": "pocket",
    "sectionLabel": "磨砂插袋",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "pocket"
    ]
  },
  {
    "slug": "tactile-04-frosted-folder",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "frosted-folder",
    "code": "T04",
    "num": "04",
    "name": "Frosted Quick Folder",
    "cn": "磨砂前盖触感文件夹",
    "cat": "pocket",
    "type": "pocket",
    "sectionLabel": "磨砂插袋",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "pocket"
    ]
  },
  {
    "slug": "tactile-05-receipt-pocket",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "receipt-pocket",
    "code": "T05",
    "num": "05",
    "name": "Pocket Receipt Drawer",
    "cn": "磨砂袋口账单收据抽屉",
    "cat": "pocket",
    "type": "pocket",
    "sectionLabel": "磨砂插袋",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "pocket"
    ]
  },
  {
    "slug": "tactile-06-media-sleeve",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "media-sleeve",
    "code": "T06",
    "num": "06",
    "name": "Translucent Media Sleeve",
    "cn": "磨砂唱片封套（点击滑出播放）",
    "cat": "pocket",
    "type": "pocket",
    "sectionLabel": "磨砂插袋",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "pocket"
    ]
  },
  {
    "slug": "tactile-07-sticker-react",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "sticker-react",
    "code": "T07",
    "num": "07",
    "name": "Sticker Reaction Bar",
    "cn": "模切贴纸点赞反应条",
    "cat": "sticker",
    "type": "sticker",
    "sectionLabel": "模切贴纸",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "sticker"
    ]
  },
  {
    "slug": "tactile-08-peel-sticker",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "peel-sticker",
    "code": "T08",
    "num": "08",
    "name": "Peel-Off Sticker",
    "cn": "可掀角模切贴纸（藏彩蛋）",
    "cat": "sticker",
    "type": "sticker",
    "sectionLabel": "模切贴纸",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "layout",
      "sticker"
    ]
  },
  {
    "slug": "tactile-09-drag-stickers",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "drag-stickers",
    "code": "T09",
    "num": "09",
    "name": "Draggable Sticker Board",
    "cn": "自由拖拽模切贴纸板",
    "cat": "sticker",
    "type": "sticker",
    "sectionLabel": "模切贴纸",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "drag",
      "rotate",
      "typing",
      "sticker"
    ]
  },
  {
    "slug": "tactile-10-status-stamp",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "status-stamp",
    "code": "T10",
    "num": "10",
    "name": "Die-cut Status Stamp",
    "cn": "点击盖章完成任务卡",
    "cat": "sticker",
    "type": "sticker",
    "sectionLabel": "模切贴纸",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "layout",
      "sticker"
    ]
  },
  {
    "slug": "tactile-11-sticker-tags",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "sticker-tags",
    "code": "T11",
    "num": "11",
    "name": "Sticker Tag Picker",
    "cn": "模切贴纸多选标签组",
    "cat": "sticker",
    "type": "sticker",
    "sectionLabel": "模切贴纸",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "sticker"
    ]
  },
  {
    "slug": "tactile-12-tear-coupon",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "tear-coupon",
    "code": "T12",
    "num": "12",
    "name": "Tear-off Coupon Sticker",
    "cn": "锯齿虚线撕拉贴纸券",
    "cat": "sticker",
    "type": "sticker",
    "sectionLabel": "模切贴纸",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "sticker"
    ]
  },
  {
    "slug": "tactile-13-soft-keycap",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "soft-keycap",
    "code": "T13",
    "num": "13",
    "name": "Soft Keycap Switch",
    "cn": "实体触感键帽开关",
    "cat": "tactile",
    "type": "tactile",
    "sectionLabel": "触感反馈",
    "packLabel": "Tactile",
    "tags": [
      "rotate",
      "typing",
      "tactile"
    ]
  },
  {
    "slug": "tactile-14-pastel-toggle",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "pastel-toggle",
    "code": "T14",
    "num": "14",
    "name": "Pastel Tactile Toggle",
    "cn": "凹槽柔光马卡龙开关",
    "cat": "tactile",
    "type": "tactile",
    "sectionLabel": "触感反馈",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "tactile"
    ]
  },
  {
    "slug": "tactile-15-tactile-seg",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "tactile-seg",
    "code": "T15",
    "num": "15",
    "name": "Tactile Segmented Bar",
    "cn": "凹槽浮起触感分段器",
    "cat": "tactile",
    "type": "tactile",
    "sectionLabel": "触感反馈",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "layout",
      "tactile"
    ]
  },
  {
    "slug": "tactile-16-plush-stepper",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "plush-stepper",
    "code": "T16",
    "num": "16",
    "name": "Plush Stepper Counter",
    "cn": "实体软弹数字步进器",
    "cat": "tactile",
    "type": "tactile",
    "sectionLabel": "触感反馈",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "layout",
      "tactile"
    ]
  },
  {
    "slug": "tactile-17-tactile-slider",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "tactile-slider",
    "code": "T17",
    "num": "17",
    "name": "Tactile Pastel Slider",
    "cn": "天蓝凹槽触感滑块",
    "cat": "tactile",
    "type": "tactile",
    "sectionLabel": "触感反馈",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "drag",
      "rotate",
      "typing",
      "tactile"
    ]
  },
  {
    "slug": "tactile-18-hold-stamp",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "hold-stamp",
    "code": "T18",
    "num": "18",
    "name": "Hold-to-Stamp Button",
    "cn": "长按触感薰衣草充能钮",
    "cat": "tactile",
    "type": "tactile",
    "sectionLabel": "触感反馈",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "tactile"
    ]
  },
  {
    "slug": "tactile-19-pastel-status",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "pastel-status",
    "code": "T19",
    "num": "19",
    "name": "Pastel Status Pill",
    "cn": "柔和马卡龙状态胶囊",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "tactile-20-pastel-toast-stack",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "pastel-toast-stack",
    "code": "T20",
    "num": "20",
    "name": "Frosted Toast Stack",
    "cn": "磨砂叠层柔和通知栈",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "feedback"
    ]
  },
  {
    "slug": "tactile-21-soft-confirm",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "soft-confirm",
    "code": "T21",
    "num": "21",
    "name": "Soft Confirm Pill",
    "cn": "触感行内展开二次确认",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "feedback"
    ]
  },
  {
    "slug": "tactile-22-copy-sticker",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "copy-sticker",
    "code": "T22",
    "num": "22",
    "name": "Copy Sticker Pop",
    "cn": "复制弹出模切贴纸反馈",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "feedback"
    ]
  },
  {
    "slug": "tactile-23-pastel-progress",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "pastel-progress",
    "code": "T23",
    "num": "23",
    "name": "Pastel Step Capsule",
    "cn": "马卡龙凹槽分段进度胶囊",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "feedback"
    ]
  },
  {
    "slug": "tactile-24-upload-pocket",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "upload-pocket",
    "code": "T24",
    "num": "24",
    "name": "Pocket Drop Upload",
    "cn": "文件投递进磨砂插袋",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "tactile-25-soft-search",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "soft-search",
    "code": "T25",
    "num": "25",
    "name": "Soft Search Capsule",
    "cn": "触感展开搜索胶囊",
    "cat": "ui",
    "type": "ui",
    "sectionLabel": "界面组件",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "ui"
    ]
  },
  {
    "slug": "tactile-26-pastel-swatches",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "pastel-swatches",
    "code": "T26",
    "num": "26",
    "name": "Pastel Swatch Picker",
    "cn": "马卡龙色板弹簧追踪环",
    "cat": "ui",
    "type": "ui",
    "sectionLabel": "界面组件",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "ui"
    ]
  },
  {
    "slug": "tactile-27-pastel-rating",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "pastel-rating",
    "code": "T27",
    "num": "27",
    "name": "Pastel Mood Rating",
    "cn": "触感马卡龙心情评分条",
    "cat": "ui",
    "type": "ui",
    "sectionLabel": "界面组件",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "ui"
    ]
  },
  {
    "slug": "tactile-28-frosted-menu",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "frosted-menu",
    "code": "T28",
    "num": "28",
    "name": "Frosted Popover Menu",
    "cn": "磨砂弹出菜单 + 奶油滑块高亮",
    "cat": "ui",
    "type": "ui",
    "sectionLabel": "界面组件",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "ui"
    ]
  },
  {
    "slug": "tactile-29-soft-accordion",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "soft-accordion",
    "code": "T29",
    "num": "29",
    "name": "Soft Accordion Card",
    "cn": "柔和色条零抖动折叠卡",
    "cat": "ui",
    "type": "ui",
    "sectionLabel": "界面组件",
    "packLabel": "Tactile",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "stagger",
      "layout",
      "ui"
    ]
  },
  {
    "slug": "tactile-30-flip-pastel-col",
    "style": "macaron",
    "pack": "tactile",
    "vol": 4,
    "id": "flip-pastel-col",
    "code": "T30",
    "num": "30",
    "name": "FLIP Pastel Column",
    "cn": "纵向流式马卡龙列表重排",
    "cat": "ui",
    "type": "ui",
    "sectionLabel": "界面组件",
    "packLabel": "Tactile",
    "tags": [
      "rotate",
      "flip",
      "layout",
      "ui"
    ]
  },
  {
    "slug": "tactile2-31-polaroid-pocket",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "polaroid-pocket",
    "code": "T231",
    "num": "31",
    "name": "Frosted Polaroid Pocket",
    "cn": "拍立得磨砂相片插袋",
    "cat": "pocket",
    "type": "pocket",
    "sectionLabel": "磨砂插袋 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "pocket"
    ]
  },
  {
    "slug": "tactile2-32-passcode-pocket",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "passcode-pocket",
    "code": "T232",
    "num": "32",
    "name": "Passcode Pocket Peek",
    "cn": "按住抽出磨砂密码卡袋",
    "cat": "pocket",
    "type": "pocket",
    "sectionLabel": "磨砂插袋 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "pocket"
    ]
  },
  {
    "slug": "tactile2-33-bookmark-ribbon",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "bookmark-ribbon",
    "code": "T233",
    "num": "33",
    "name": "Bookmark Ribbon Pocket",
    "cn": "磨砂书签丝带拉动袋",
    "cat": "pocket",
    "type": "pocket",
    "sectionLabel": "磨砂插袋 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "pocket"
    ]
  },
  {
    "slug": "tactile2-34-frosted-note-clip",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "frosted-note-clip",
    "code": "T234",
    "num": "34",
    "name": "Frosted Note Clip",
    "cn": "磨砂透明夹便签切换卡",
    "cat": "pocket",
    "type": "pocket",
    "sectionLabel": "磨砂插袋 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "pocket"
    ]
  },
  {
    "slug": "tactile2-35-pocket-calendar",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "pocket-calendar",
    "code": "T235",
    "num": "35",
    "name": "Pocket Mini Calendar",
    "cn": "磨砂日历日程抽拉袋",
    "cat": "pocket",
    "type": "pocket",
    "sectionLabel": "磨砂插袋 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "pocket"
    ]
  },
  {
    "slug": "tactile2-36-frosted-link-pocket",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "frosted-link-pocket",
    "code": "T236",
    "num": "36",
    "name": "Frosted Link Pocket",
    "cn": "磨砂链接预览探头袋",
    "cat": "pocket",
    "type": "pocket",
    "sectionLabel": "磨砂插袋 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "pocket"
    ]
  },
  {
    "slug": "tactile2-37-mood-sticker",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "mood-sticker",
    "code": "T237",
    "num": "37",
    "name": "Die-cut Mood Switcher",
    "cn": "模切心情贴纸轮盘胶囊",
    "cat": "sticker",
    "type": "sticker",
    "sectionLabel": "模切贴纸 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "layout",
      "sticker"
    ]
  },
  {
    "slug": "tactile2-38-priority-sticker",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "priority-sticker",
    "code": "T238",
    "num": "38",
    "name": "Sticker Priority Badge",
    "cn": "模切优先级贴纸循环卡",
    "cat": "sticker",
    "type": "sticker",
    "sectionLabel": "模切贴纸 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "sticker"
    ]
  },
  {
    "slug": "tactile2-39-check-seal",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "check-seal",
    "code": "T239",
    "num": "39",
    "name": "Die-cut Check Seal",
    "cn": "模切邮票勾选盖章列表",
    "cat": "sticker",
    "type": "sticker",
    "sectionLabel": "模切贴纸 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "layout",
      "sticker"
    ]
  },
  {
    "slug": "tactile2-40-avatar-sticker",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "avatar-sticker",
    "code": "T240",
    "num": "40",
    "name": "Sticker Avatar Badge",
    "cn": "模切状态贴纸头像徽章",
    "cat": "sticker",
    "type": "sticker",
    "sectionLabel": "模切贴纸 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "layout",
      "sticker"
    ]
  },
  {
    "slug": "tactile2-41-postage-stamp",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "postage-stamp",
    "code": "T241",
    "num": "41",
    "name": "Postage Stamp Share",
    "cn": "模切邮票分享按钮",
    "cat": "sticker",
    "type": "sticker",
    "sectionLabel": "模切贴纸 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "sticker"
    ]
  },
  {
    "slug": "tactile2-42-sticker-stack",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "sticker-stack",
    "code": "T242",
    "num": "42",
    "name": "Layered Sticker Stack",
    "cn": "叠层模切贴纸手势翻牌",
    "cat": "sticker",
    "type": "sticker",
    "sectionLabel": "模切贴纸 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "sticker"
    ]
  },
  {
    "slug": "tactile2-43-tactile-dial",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "tactile-dial",
    "code": "T243",
    "num": "43",
    "name": "Tactile Pastel Dial",
    "cn": "马卡龙实体阻尼旋钮",
    "cat": "tactile",
    "type": "tactile",
    "sectionLabel": "触感反馈 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "drag",
      "rotate",
      "typing",
      "layout",
      "tactile"
    ]
  },
  {
    "slug": "tactile2-44-plush-radio",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "plush-radio",
    "code": "T244",
    "num": "44",
    "name": "Plush Radio Cards",
    "cn": "实体下陷马卡龙单选卡",
    "cat": "tactile",
    "type": "tactile",
    "sectionLabel": "触感反馈 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "layout",
      "tactile"
    ]
  },
  {
    "slug": "tactile2-45-rocker-switch",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "rocker-switch",
    "code": "T245",
    "num": "45",
    "name": "Tactile Rocker Switch",
    "cn": "实体双态翘板开关",
    "cat": "tactile",
    "type": "tactile",
    "sectionLabel": "触感反馈 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "layout",
      "tactile"
    ]
  },
  {
    "slug": "tactile2-46-vertical-fader",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "vertical-fader",
    "code": "T246",
    "num": "46",
    "name": "Pastel Vertical Fader",
    "cn": "蜜桃竖向凹槽触感推子",
    "cat": "tactile",
    "type": "tactile",
    "sectionLabel": "触感反馈 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "drag",
      "rotate",
      "typing",
      "tactile"
    ]
  },
  {
    "slug": "tactile2-47-keycap-combo",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "keycap-combo",
    "code": "T247",
    "num": "47",
    "name": "Keycap Shortcut Combo",
    "cn": "实体机械组合键帽触发",
    "cat": "tactile",
    "type": "tactile",
    "sectionLabel": "触感反馈 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "rotate",
      "typing",
      "layout",
      "tactile"
    ]
  },
  {
    "slug": "tactile2-48-tactile-dual-range",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "tactile-dual-range",
    "code": "T248",
    "num": "48",
    "name": "Pastel Dual Range",
    "cn": "薰衣草凹槽双端区间滑块",
    "cat": "tactile",
    "type": "tactile",
    "sectionLabel": "触感反馈 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "drag",
      "rotate",
      "typing",
      "tactile"
    ]
  },
  {
    "slug": "tactile2-49-pastel-sync",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "pastel-sync",
    "code": "T249",
    "num": "49",
    "name": "Pastel Sync Capsule",
    "cn": "马卡龙三态宽度变形同步钮",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "morph",
      "feedback"
    ]
  },
  {
    "slug": "tactile2-50-frosted-undo",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "frosted-undo",
    "code": "T250",
    "num": "50",
    "name": "Frosted Undo Pill",
    "cn": "磨砂倒计时撤销提示（悬停暂停）",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "feedback"
    ]
  },
  {
    "slug": "tactile2-51-like-burst",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "like-burst",
    "code": "T251",
    "num": "51",
    "name": "Tactile Like Burst",
    "cn": "马卡龙点赞粒子爆裂钮",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "particle",
      "typing",
      "feedback"
    ]
  },
  {
    "slug": "tactile2-52-soft-skeleton",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "soft-skeleton",
    "code": "T252",
    "num": "52",
    "name": "Paper Skeleton Fade",
    "cn": "纸感柔和骨架屏交叉淡入",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "rotate",
      "blur",
      "typing",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "tactile2-53-frosted-ring",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "frosted-ring",
    "code": "T253",
    "num": "53",
    "name": "Frosted Progress Ring",
    "cn": "磨砂环形进度点击推进",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "tactile2-54-empty-pocket",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "empty-pocket",
    "code": "T254",
    "num": "54",
    "name": "Empty State Pocket",
    "cn": "空状态引导磨砂插袋",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "tactile2-55-pastel-dock",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "pastel-dock",
    "code": "T255",
    "num": "55",
    "name": "Pastel Monochrome Dock",
    "cn": "炭黑底栏 + 奶油滑块导航",
    "cat": "ui",
    "type": "ui",
    "sectionLabel": "界面组件 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "magnetic",
      "rotate",
      "typing",
      "layout",
      "ui"
    ]
  },
  {
    "slug": "tactile2-56-frosted-tooltip-bar",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "frosted-tooltip-bar",
    "code": "T256",
    "num": "56",
    "name": "Frosted Tooltip Bar",
    "cn": "工具栏磨砂共享浮标提示",
    "cat": "ui",
    "type": "ui",
    "sectionLabel": "界面组件 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "ui"
    ]
  },
  {
    "slug": "tactile2-57-soft-tag-input",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "soft-tag-input",
    "code": "T257",
    "num": "57",
    "name": "Pastel Sticker Tag Input",
    "cn": "凹槽马卡龙贴纸标签输入",
    "cat": "ui",
    "type": "ui",
    "sectionLabel": "界面组件 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "ui"
    ]
  },
  {
    "slug": "tactile2-58-tactile-breadcrumb",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "tactile-breadcrumb",
    "code": "T258",
    "num": "58",
    "name": "Tactile Breadcrumb Pill",
    "cn": "触感胶囊平滑展开面包屑",
    "cat": "ui",
    "type": "ui",
    "sectionLabel": "界面组件 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "rotate",
      "layout",
      "ui"
    ]
  },
  {
    "slug": "tactile2-59-soft-inline-edit",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "soft-inline-edit",
    "code": "T259",
    "num": "59",
    "name": "Soft Inline Title Edit",
    "cn": "纸感行内点击即编辑标题",
    "cat": "ui",
    "type": "ui",
    "sectionLabel": "界面组件 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "rotate",
      "ui"
    ]
  },
  {
    "slug": "tactile2-60-tactile-split",
    "style": "macaron",
    "pack": "tactile2",
    "vol": 5,
    "id": "tactile-split",
    "code": "T260",
    "num": "60",
    "name": "Tactile Pastel Split",
    "cn": "磨砂与马卡龙双栏调节条",
    "cat": "ui",
    "type": "ui",
    "sectionLabel": "界面组件 · 进阶",
    "packLabel": "Tactile Vol.2",
    "tags": [
      "spring",
      "drag",
      "rotate",
      "blur",
      "typing",
      "layout",
      "ui"
    ]
  }
];

export const SECTIONS: DemoSection[] = [
  {
    "key": "tactile-pocket",
    "name": "磨砂插袋",
    "cat": "pocket",
    "type": "pocket",
    "label": "磨砂插袋",
    "pack": "tactile",
    "packLabel": "Tactile",
    "vol": 4,
    "count": 6,
    "desc": "半透明磨砂插袋、抽拉卡与票据核销的糖彩质感",
    "slugs": [
      "tactile-01-frosted-pocket-card",
      "tactile-02-pocket-stack",
      "tactile-03-ticket-pocket",
      "tactile-04-frosted-folder",
      "tactile-05-receipt-pocket",
      "tactile-06-media-sleeve"
    ]
  },
  {
    "key": "tactile-sticker",
    "name": "模切贴纸",
    "cat": "sticker",
    "type": "sticker",
    "label": "模切贴纸",
    "pack": "tactile",
    "packLabel": "Tactile",
    "vol": 4,
    "count": 6,
    "desc": "模切贴纸、反应条与贴附剥落的纸感边缘",
    "slugs": [
      "tactile-07-sticker-react",
      "tactile-08-peel-sticker",
      "tactile-09-drag-stickers",
      "tactile-10-status-stamp",
      "tactile-11-sticker-tags",
      "tactile-12-tear-coupon"
    ]
  },
  {
    "key": "tactile-tactile",
    "name": "触感反馈",
    "cat": "tactile",
    "type": "tactile",
    "label": "触感反馈",
    "pack": "tactile",
    "packLabel": "Tactile",
    "vol": 4,
    "count": 6,
    "desc": "按压、回弹与拟物触感的柔和手感",
    "slugs": [
      "tactile-13-soft-keycap",
      "tactile-14-pastel-toggle",
      "tactile-15-tactile-seg",
      "tactile-16-plush-stepper",
      "tactile-17-tactile-slider",
      "tactile-18-hold-stamp"
    ]
  },
  {
    "key": "tactile-feedback",
    "name": "操作与反馈",
    "cat": "feedback",
    "type": "feedback",
    "label": "操作与反馈",
    "pack": "tactile",
    "packLabel": "Tactile",
    "vol": 4,
    "count": 6,
    "desc": "马卡龙配色的提交、确认与状态反馈",
    "slugs": [
      "tactile-19-pastel-status",
      "tactile-20-pastel-toast-stack",
      "tactile-21-soft-confirm",
      "tactile-22-copy-sticker",
      "tactile-23-pastel-progress",
      "tactile-24-upload-pocket"
    ]
  },
  {
    "key": "tactile-ui",
    "name": "界面组件",
    "cat": "ui",
    "type": "ui",
    "label": "界面组件",
    "pack": "tactile",
    "packLabel": "Tactile",
    "vol": 4,
    "count": 6,
    "desc": "卡片、列表与控件在糖彩玻璃下的形态",
    "slugs": [
      "tactile-25-soft-search",
      "tactile-26-pastel-swatches",
      "tactile-27-pastel-rating",
      "tactile-28-frosted-menu",
      "tactile-29-soft-accordion",
      "tactile-30-flip-pastel-col"
    ]
  },
  {
    "key": "tactile2-pocket",
    "name": "磨砂插袋 · 进阶",
    "cat": "pocket",
    "type": "pocket",
    "label": "磨砂插袋 · 进阶",
    "pack": "tactile2",
    "packLabel": "Tactile Vol.2",
    "vol": 5,
    "count": 6,
    "desc": "进阶磨砂插袋与多层抽拉的糖彩质感",
    "slugs": [
      "tactile2-31-polaroid-pocket",
      "tactile2-32-passcode-pocket",
      "tactile2-33-bookmark-ribbon",
      "tactile2-34-frosted-note-clip",
      "tactile2-35-pocket-calendar",
      "tactile2-36-frosted-link-pocket"
    ]
  },
  {
    "key": "tactile2-sticker",
    "name": "模切贴纸 · 进阶",
    "cat": "sticker",
    "type": "sticker",
    "label": "模切贴纸 · 进阶",
    "pack": "tactile2",
    "packLabel": "Tactile Vol.2",
    "vol": 5,
    "count": 6,
    "desc": "进阶模切贴纸与纸感剥落的边缘细节",
    "slugs": [
      "tactile2-37-mood-sticker",
      "tactile2-38-priority-sticker",
      "tactile2-39-check-seal",
      "tactile2-40-avatar-sticker",
      "tactile2-41-postage-stamp",
      "tactile2-42-sticker-stack"
    ]
  },
  {
    "key": "tactile2-tactile",
    "name": "触感反馈 · 进阶",
    "cat": "tactile",
    "type": "tactile",
    "label": "触感反馈 · 进阶",
    "pack": "tactile2",
    "packLabel": "Tactile Vol.2",
    "vol": 5,
    "count": 6,
    "desc": "进阶按压、回弹与拟物触感",
    "slugs": [
      "tactile2-43-tactile-dial",
      "tactile2-44-plush-radio",
      "tactile2-45-rocker-switch",
      "tactile2-46-vertical-fader",
      "tactile2-47-keycap-combo",
      "tactile2-48-tactile-dual-range"
    ]
  },
  {
    "key": "tactile2-feedback",
    "name": "操作与反馈 · 进阶",
    "cat": "feedback",
    "type": "feedback",
    "label": "操作与反馈 · 进阶",
    "pack": "tactile2",
    "packLabel": "Tactile Vol.2",
    "vol": 5,
    "count": 6,
    "desc": "进阶马卡龙配色下的操作反馈",
    "slugs": [
      "tactile2-49-pastel-sync",
      "tactile2-50-frosted-undo",
      "tactile2-51-like-burst",
      "tactile2-52-soft-skeleton",
      "tactile2-53-frosted-ring",
      "tactile2-54-empty-pocket"
    ]
  },
  {
    "key": "tactile2-ui",
    "name": "界面组件 · 进阶",
    "cat": "ui",
    "type": "ui",
    "label": "界面组件 · 进阶",
    "pack": "tactile2",
    "packLabel": "Tactile Vol.2",
    "vol": 5,
    "count": 6,
    "desc": "进阶卡片、列表与糖彩玻璃控件",
    "slugs": [
      "tactile2-55-pastel-dock",
      "tactile2-56-frosted-tooltip-bar",
      "tactile2-57-soft-tag-input",
      "tactile2-58-tactile-breadcrumb",
      "tactile2-59-soft-inline-edit",
      "tactile2-60-tactile-split"
    ]
  }
];

export const DEMO_BY_SLUG: Record<string, DemoMeta> = Object.fromEntries(DEMOS.map((d) => [d.slug, d]));
