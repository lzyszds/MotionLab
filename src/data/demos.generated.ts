// AUTO-GENERATED from references/motion-studio-pro*.html / curated via scripts/extract-demos.mjs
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
    "slug": "pro-01-morph-submit",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "morph-submit",
    "code": "P01",
    "num": "01",
    "name": "Morphing Submit",
    "cn": "三态物理变形提交按钮",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "morph",
      "feedback"
    ]
  },
  {
    "slug": "pro-02-inline-confirm",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "inline-confirm",
    "code": "P02",
    "num": "02",
    "name": "Inline Confirm Morph",
    "cn": "行内弹簧展开二次确认",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "morph",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "pro-03-undo-toast",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "undo-toast",
    "code": "P03",
    "num": "03",
    "name": "Hover-Pause Undo Toast",
    "cn": "悬停暂停倒计时的撤销提示",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "feedback"
    ]
  },
  {
    "slug": "pro-04-live-status",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "live-status",
    "code": "P04",
    "num": "04",
    "name": "Live Status Pill",
    "cn": "灵动岛式自动保存状态胶囊",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "feedback"
    ]
  },
  {
    "slug": "pro-05-copy-morph",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "copy-morph",
    "code": "P05",
    "num": "05",
    "name": "Copy Morph + Sparks",
    "cn": "复制图标变形与粒子微闪",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "rotate",
      "particle",
      "blur",
      "typing",
      "morph",
      "feedback"
    ]
  },
  {
    "slug": "pro-06-selection-dock",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "selection-dock",
    "code": "P06",
    "num": "06",
    "name": "Floating Selection Dock",
    "cn": "多选底部弹簧操作坞",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "操作与反馈",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "magnetic",
      "rotate",
      "blur",
      "typing",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "pro-07-vercel-tabs",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "vercel-tabs",
    "code": "P07",
    "num": "07",
    "name": "Vercel Dual-Track Tabs",
    "cn": "双层悬停光斑 + 弹簧底线 Tab",
    "cat": "nav",
    "type": "nav",
    "sectionLabel": "导航与布局",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "nav"
    ]
  },
  {
    "slug": "pro-08-rubber-seg",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "rubber-seg",
    "code": "P08",
    "num": "08",
    "name": "Rubber Segmented",
    "cn": "液态拉伸分段控制器",
    "cat": "nav",
    "type": "nav",
    "sectionLabel": "导航与布局",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "rotate",
      "liquid",
      "typing",
      "layout",
      "nav"
    ]
  },
  {
    "slug": "pro-09-spring-accordion",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "spring-accordion",
    "code": "P09",
    "num": "09",
    "name": "Spring Accordion",
    "cn": "零抖动折叠 + 内容模糊淡入",
    "cat": "nav",
    "type": "nav",
    "sectionLabel": "导航与布局",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "stagger",
      "layout",
      "nav"
    ]
  },
  {
    "slug": "pro-10-popover-menu",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "popover-menu",
    "code": "P10",
    "num": "10",
    "name": "Linear Popover Menu",
    "cn": "方向感知弹出菜单 + 滑块高亮",
    "cat": "nav",
    "type": "nav",
    "sectionLabel": "导航与布局",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "nav"
    ]
  },
  {
    "slug": "pro-11-morph-search",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "morph-search",
    "code": "P11",
    "num": "11",
    "name": "Morphing Search Pill",
    "cn": "图标无缝展开搜索胶囊",
    "cat": "nav",
    "type": "nav",
    "sectionLabel": "导航与布局",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "morph",
      "layout",
      "nav"
    ]
  },
  {
    "slug": "pro-12-animated-crumb",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "animated-crumb",
    "code": "P12",
    "num": "12",
    "name": "Fluid Breadcrumb",
    "cn": "平滑展开/折叠面包屑",
    "cat": "nav",
    "type": "nav",
    "sectionLabel": "导航与布局",
    "packLabel": "Pro",
    "tags": [
      "rotate",
      "liquid",
      "blur",
      "stagger",
      "layout",
      "nav"
    ]
  },
  {
    "slug": "pro-13-inline-edit",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "inline-edit",
    "code": "P13",
    "num": "13",
    "name": "Seamless Inline Edit",
    "cn": "零偏移行内点击编辑",
    "cat": "form",
    "type": "form",
    "sectionLabel": "输入与表单",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "form"
    ]
  },
  {
    "slug": "pro-14-filter-chips",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "filter-chips",
    "code": "P14",
    "num": "14",
    "name": "Spring Filter Chips",
    "cn": "弹簧勾选展开筛选标签",
    "cat": "form",
    "type": "form",
    "sectionLabel": "输入与表单",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "form"
    ]
  },
  {
    "slug": "pro-15-upload-dz",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "upload-dz",
    "code": "P15",
    "num": "15",
    "name": "Tactile Dropzone",
    "cn": "交互式上传进度区",
    "cat": "form",
    "type": "form",
    "sectionLabel": "输入与表单",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "form"
    ]
  },
  {
    "slug": "pro-16-tactile-otp",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "tactile-otp",
    "code": "P16",
    "num": "16",
    "name": "Tactile OTP Verify",
    "cn": "弹性验证码（输 1234 通过）",
    "cat": "form",
    "type": "form",
    "sectionLabel": "输入与表单",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "rotate",
      "form"
    ]
  },
  {
    "slug": "pro-17-char-ring",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "char-ring",
    "code": "P17",
    "num": "17",
    "name": "Limit Ring + Shake",
    "cn": "环形字数进度 + 超限阻尼抖动",
    "cat": "form",
    "type": "form",
    "sectionLabel": "输入与表单",
    "packLabel": "Pro",
    "tags": [
      "rotate",
      "form"
    ]
  },
  {
    "slug": "pro-18-float-pass",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "float-pass",
    "code": "P18",
    "num": "18",
    "name": "Float Label + Peek",
    "cn": "浮动标签 + SVG 密码显隐",
    "cat": "form",
    "type": "form",
    "sectionLabel": "输入与表单",
    "packLabel": "Pro",
    "tags": [
      "rotate",
      "blur",
      "typing",
      "layout",
      "form"
    ]
  },
  {
    "slug": "pro-19-flip-drag",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "flip-drag",
    "code": "P19",
    "num": "19",
    "name": "Pointer FLIP Reorder",
    "cn": "真实指针拖拽 + 丝滑重排",
    "cat": "data",
    "type": "data",
    "sectionLabel": "列表与浮层",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "drag",
      "rotate",
      "typing",
      "flip",
      "layout",
      "data"
    ]
  },
  {
    "slug": "pro-20-sonner-stack",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "sonner-stack",
    "code": "P20",
    "num": "20",
    "name": "Sonner Toast Stack",
    "cn": "可触发新增 + 悬停展开通知栈",
    "cat": "data",
    "type": "data",
    "sectionLabel": "列表与浮层",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "rotate",
      "data"
    ]
  },
  {
    "slug": "pro-21-cmd-palette",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "cmd-palette",
    "code": "P21",
    "num": "21",
    "name": "Command Menu Highlight",
    "cn": "实时过滤 + 滑块高亮命令面板",
    "cat": "data",
    "type": "data",
    "sectionLabel": "列表与浮层",
    "packLabel": "Pro",
    "tags": [
      "rotate",
      "blur",
      "typing",
      "data"
    ]
  },
  {
    "slug": "pro-22-skeleton-fade",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "skeleton-fade",
    "code": "P22",
    "num": "22",
    "name": "Blur Skeleton Crossfade",
    "cn": "零偏移模糊交叉淡入骨架屏",
    "cat": "data",
    "type": "data",
    "sectionLabel": "列表与浮层",
    "packLabel": "Pro",
    "tags": [
      "rotate",
      "blur",
      "typing",
      "layout",
      "data"
    ]
  },
  {
    "slug": "pro-23-intent-hover",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "intent-hover",
    "code": "P23",
    "num": "23",
    "name": "Intent Hover Preview",
    "cn": "带意图延迟的模糊预览浮卡",
    "cat": "data",
    "type": "data",
    "sectionLabel": "列表与浮层",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "layout",
      "data"
    ]
  },
  {
    "slug": "pro-24-spring-split",
    "style": "studio",
    "pack": "pro",
    "vol": 1,
    "id": "spring-split",
    "code": "P24",
    "num": "24",
    "name": "Spring Split Pane",
    "cn": "阻尼双栏分割线（双击复位）",
    "cat": "data",
    "type": "data",
    "sectionLabel": "列表与浮层",
    "packLabel": "Pro",
    "tags": [
      "spring",
      "drag",
      "rotate",
      "typing",
      "layout",
      "data"
    ]
  },
  {
    "slug": "curated-01-flip-col-filter",
    "style": "studio",
    "pack": "curated",
    "vol": 2,
    "id": "flip-col-filter",
    "code": "C01",
    "num": "01",
    "name": "FLIP Column Filter",
    "cn": "纵向流式重排（4→2 垂直补位）",
    "cat": "layout",
    "type": "layout",
    "sectionLabel": "布局与卡片",
    "packLabel": "Curated",
    "tags": [
      "rotate",
      "typing",
      "flip",
      "layout"
    ]
  },
  {
    "slug": "curated-02-reasoning-accordion",
    "style": "studio",
    "pack": "curated",
    "vol": 2,
    "id": "reasoning-accordion",
    "code": "C02",
    "num": "02",
    "name": "Reasoning Accordion",
    "cn": "推理步骤折叠",
    "cat": "ai",
    "type": "ai",
    "sectionLabel": "AI 与状态",
    "packLabel": "Curated",
    "tags": [
      "rotate",
      "blur",
      "stagger",
      "layout",
      "ai"
    ]
  },
  {
    "slug": "curated-03-tilt-card",
    "style": "studio",
    "pack": "curated",
    "vol": 2,
    "id": "tilt-card",
    "code": "C03",
    "num": "03",
    "name": "Tilt Card",
    "cn": "3D 镜面倾斜卡片",
    "cat": "layout",
    "type": "layout",
    "sectionLabel": "布局与卡片",
    "packLabel": "Curated",
    "tags": [
      "rotate",
      "layout"
    ]
  },
  {
    "slug": "curated-04-cart-badge",
    "style": "studio",
    "pack": "curated",
    "vol": 2,
    "id": "cart-badge",
    "code": "C04",
    "num": "04",
    "name": "Cart Badge",
    "cn": "购物车角标弹跳",
    "cat": "layout",
    "type": "layout",
    "sectionLabel": "布局与卡片",
    "packLabel": "Curated",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "layout"
    ]
  },
  {
    "slug": "curated-05-plan-picker",
    "style": "studio",
    "pack": "curated",
    "vol": 2,
    "id": "plan-picker",
    "code": "C05",
    "num": "05",
    "name": "Plan Picker",
    "cn": "套餐滑框选择器",
    "cat": "layout",
    "type": "layout",
    "sectionLabel": "布局与卡片",
    "packLabel": "Curated",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout"
    ]
  },
  {
    "slug": "curated-06-haptic-dial",
    "style": "studio",
    "pack": "curated",
    "vol": 2,
    "id": "haptic-dial",
    "code": "C06",
    "num": "06",
    "name": "Haptic Dial",
    "cn": "精密阻尼旋钮（支持旋转拖拽）",
    "cat": "control",
    "type": "control",
    "sectionLabel": "物理控制",
    "packLabel": "Curated",
    "tags": [
      "spring",
      "drag",
      "rotate",
      "typing",
      "layout",
      "control"
    ]
  },
  {
    "slug": "curated-07-liquid-tab-pill",
    "style": "studio",
    "pack": "curated",
    "vol": 2,
    "id": "liquid-tab-pill",
    "code": "C07",
    "num": "07",
    "name": "Liquid Tab Pill",
    "cn": "液态粘滞导航栏",
    "cat": "layout",
    "type": "layout",
    "sectionLabel": "布局与卡片",
    "packLabel": "Curated",
    "tags": [
      "spring",
      "rotate",
      "liquid",
      "typing",
      "layout"
    ]
  },
  {
    "slug": "curated-08-magnetic-dock",
    "style": "studio",
    "pack": "curated",
    "vol": 2,
    "id": "magnetic-dock",
    "code": "C08",
    "num": "08",
    "name": "Magnetic Dock",
    "cn": "桌面磁吸放大底栏",
    "cat": "control",
    "type": "control",
    "sectionLabel": "物理控制",
    "packLabel": "Curated",
    "tags": [
      "magnetic",
      "rotate",
      "typing",
      "layout",
      "control"
    ]
  },
  {
    "slug": "curated-09-thought-pill",
    "style": "studio",
    "pack": "curated",
    "vol": 2,
    "id": "thought-pill",
    "code": "C09",
    "num": "09",
    "name": "Thought Pill",
    "cn": "AI 思考流光胶囊",
    "cat": "ai",
    "type": "ai",
    "sectionLabel": "AI 与状态",
    "packLabel": "Curated",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "ai"
    ]
  },
  {
    "slug": "curated-10-segmented-progress",
    "style": "studio",
    "pack": "curated",
    "vol": 2,
    "id": "segmented-progress",
    "code": "C10",
    "num": "10",
    "name": "Segmented Progress",
    "cn": "分段步进进度条",
    "cat": "ai",
    "type": "ai",
    "sectionLabel": "AI 与状态",
    "packLabel": "Curated",
    "tags": [
      "rotate",
      "typing",
      "layout",
      "ai"
    ]
  },
  {
    "slug": "curated-11-inertia-wheel",
    "style": "studio",
    "pack": "curated",
    "vol": 2,
    "id": "inertia-wheel",
    "code": "C11",
    "num": "11",
    "name": "Inertia Wheel",
    "cn": "3D 惯性滚轮（拖拽/滚轮）",
    "cat": "control",
    "type": "control",
    "sectionLabel": "物理控制",
    "packLabel": "Curated",
    "tags": [
      "drag",
      "rotate",
      "typing",
      "inertia",
      "layout",
      "control"
    ]
  },
  {
    "slug": "curated-12-liquid-gooey-fab",
    "style": "studio",
    "pack": "curated",
    "vol": 2,
    "id": "liquid-gooey-fab",
    "code": "C12",
    "num": "12",
    "name": "Liquid Gooey FAB",
    "cn": "水银液态融球展开",
    "cat": "control",
    "type": "control",
    "sectionLabel": "物理控制",
    "packLabel": "Curated",
    "tags": [
      "spring",
      "rotate",
      "liquid",
      "typing",
      "layout",
      "control"
    ]
  },
  {
    "slug": "curated-13-pixel-dissolve",
    "style": "studio",
    "pack": "curated",
    "vol": 2,
    "id": "pixel-dissolve",
    "code": "C13",
    "num": "13",
    "name": "Pixel Dissolve",
    "cn": "像素粒子消散确认",
    "cat": "ai",
    "type": "ai",
    "sectionLabel": "AI 与状态",
    "packLabel": "Curated",
    "tags": [
      "spring",
      "rotate",
      "particle",
      "blur",
      "typing",
      "layout",
      "ai"
    ]
  },
  {
    "slug": "curated-14-hold-biometric-ring",
    "style": "studio",
    "pack": "curated",
    "vol": 2,
    "id": "hold-biometric-ring",
    "code": "C14",
    "num": "14",
    "name": "Hold Biometric Ring",
    "cn": "长按充能确认环",
    "cat": "control",
    "type": "control",
    "sectionLabel": "物理控制",
    "packLabel": "Curated",
    "tags": [
      "spring",
      "rotate",
      "typing",
      "layout",
      "control"
    ]
  },
  {
    "slug": "pro2-25-spring-switch",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "spring-switch",
    "code": "V225",
    "num": "25",
    "name": "Tactile Spring Switch",
    "cn": "按压拉伸弹性开关",
    "cat": "control",
    "type": "control",
    "sectionLabel": "操作与控制",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "control"
    ]
  },
  {
    "slug": "pro2-26-split-action",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "split-action",
    "code": "V226",
    "num": "26",
    "name": "Split Action Button",
    "cn": "分裂主次操作按钮",
    "cat": "control",
    "type": "control",
    "sectionLabel": "操作与控制",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "control"
    ]
  },
  {
    "slug": "pro2-27-hold-destruct",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "hold-destruct",
    "code": "V227",
    "num": "27",
    "name": "Hold to Destruct",
    "cn": "长按充能危险操作（松手回弹）",
    "cat": "control",
    "type": "control",
    "sectionLabel": "操作与控制",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "control"
    ]
  },
  {
    "slug": "pro2-28-odometer-stepper",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "odometer-stepper",
    "code": "V228",
    "num": "28",
    "name": "Odometer Stepper",
    "cn": "方向滚轮步进器（边界阻尼）",
    "cat": "control",
    "type": "control",
    "sectionLabel": "操作与控制",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "control"
    ]
  },
  {
    "slug": "pro2-29-star-rating",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "star-rating",
    "code": "V229",
    "num": "29",
    "name": "Spring Star Rating",
    "cn": "弹簧星级评分 + 评价提示",
    "cat": "control",
    "type": "control",
    "sectionLabel": "操作与控制",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "control"
    ]
  },
  {
    "slug": "pro2-30-pin-toggle",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "pin-toggle",
    "code": "V230",
    "num": "30",
    "name": "Pin & Counter Morph",
    "cn": "收藏/置顶弹性按钮 + 计数滚轮",
    "cat": "control",
    "type": "control",
    "sectionLabel": "操作与控制",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "morph",
      "layout",
      "control"
    ]
  },
  {
    "slug": "pro2-31-sidebar-rail",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "sidebar-rail",
    "code": "V231",
    "num": "31",
    "name": "Collapsible Rail",
    "cn": "平滑折叠侧边栏 + 滑块指示",
    "cat": "nav",
    "type": "nav",
    "sectionLabel": "导航与视图",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "stagger",
      "nav"
    ]
  },
  {
    "slug": "pro2-32-shared-tooltip",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "shared-tooltip",
    "code": "V232",
    "num": "32",
    "name": "Gliding Shared Tooltip",
    "cn": "工具栏丝滑跟随共享提示",
    "cat": "nav",
    "type": "nav",
    "sectionLabel": "导航与视图",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "nav"
    ]
  },
  {
    "slug": "pro2-33-fluid-pagination",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "fluid-pagination",
    "code": "V233",
    "num": "33",
    "name": "Elastic Pagination",
    "cn": "弹性拉伸分页控制器",
    "cat": "nav",
    "type": "nav",
    "sectionLabel": "导航与视图",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "nav"
    ]
  },
  {
    "slug": "pro2-34-step-wizard",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "step-wizard",
    "code": "V234",
    "num": "34",
    "name": "Step Wizard Progress",
    "cn": "分步向导进度连线",
    "cat": "nav",
    "type": "nav",
    "sectionLabel": "导航与视图",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "nav"
    ]
  },
  {
    "slug": "pro2-35-drag-sheet",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "drag-sheet",
    "code": "V235",
    "num": "35",
    "name": "Draggable Bottom Sheet",
    "cn": "可下拉拖拽关闭的底部抽屉",
    "cat": "nav",
    "type": "nav",
    "sectionLabel": "导航与视图",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "drag",
      "rotate",
      "blur",
      "layout",
      "nav"
    ]
  },
  {
    "slug": "pro2-36-context-menu",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "context-menu",
    "code": "V236",
    "num": "36",
    "name": "Cursor Context Menu",
    "cn": "鼠标坐标定位右键菜单",
    "cat": "nav",
    "type": "nav",
    "sectionLabel": "导航与视图",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "nav"
    ]
  },
  {
    "slug": "pro2-37-tag-input",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "tag-input",
    "code": "V237",
    "num": "37",
    "name": "Spring Tag Input",
    "cn": "弹性标签输入（无跳变移除）",
    "cat": "picker",
    "type": "picker",
    "sectionLabel": "输入与选择",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "picker"
    ]
  },
  {
    "slug": "pro2-38-dual-range",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "dual-range",
    "code": "V238",
    "num": "38",
    "name": "Dual-Thumb Range",
    "cn": "双端区间滑块 + 拖拽浮标",
    "cat": "picker",
    "type": "picker",
    "sectionLabel": "输入与选择",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "drag",
      "rotate",
      "blur",
      "typing",
      "picker"
    ]
  },
  {
    "slug": "pro2-39-color-swatch",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "color-swatch",
    "code": "V239",
    "num": "39",
    "name": "Gliding Swatch Picker",
    "cn": "弹簧外环追踪色板选择器",
    "cat": "picker",
    "type": "picker",
    "sectionLabel": "输入与选择",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "picker"
    ]
  },
  {
    "slug": "pro2-40-combobox",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "combobox",
    "code": "V240",
    "num": "40",
    "name": "Fluid Combobox",
    "cn": "模糊过滤下拉选择器",
    "cat": "picker",
    "type": "picker",
    "sectionLabel": "输入与选择",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "liquid",
      "blur",
      "typing",
      "picker"
    ]
  },
  {
    "slug": "pro2-41-scrub-slider",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "scrub-slider",
    "code": "V241",
    "num": "41",
    "name": "Scrub Bar Control",
    "cn": "电容式拖拽数值滑条",
    "cat": "picker",
    "type": "picker",
    "sectionLabel": "输入与选择",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "drag",
      "rotate",
      "blur",
      "typing",
      "picker"
    ]
  },
  {
    "slug": "pro2-42-shortcut-rec",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "shortcut-rec",
    "code": "V242",
    "num": "42",
    "name": "Shortcut Recorder",
    "cn": "快捷键录制器（支持真实按键）",
    "cat": "picker",
    "type": "picker",
    "sectionLabel": "输入与选择",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "picker"
    ]
  },
  {
    "slug": "pro2-43-metric-card",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "metric-card",
    "code": "V243",
    "num": "43",
    "name": "Morphing Metric Card",
    "cn": "曲线变形 KPI 数据指标卡",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与反馈",
    "packLabel": "Pro Vol.2",
    "tags": [
      "rotate",
      "blur",
      "morph",
      "layout",
      "data"
    ]
  },
  {
    "slug": "pro2-44-filter-rows",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "filter-rows",
    "code": "V244",
    "num": "44",
    "name": "Smooth Filter Rows",
    "cn": "无跳变高度折叠列表筛选",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与反馈",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "stagger",
      "layout",
      "data"
    ]
  },
  {
    "slug": "pro2-45-transfer-card",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "transfer-card",
    "code": "V245",
    "num": "45",
    "name": "File Transfer Card",
    "cn": "可暂停/继续文件传输进度卡",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与反馈",
    "packLabel": "Pro Vol.2",
    "tags": [
      "rotate",
      "blur",
      "layout",
      "data"
    ]
  },
  {
    "slug": "pro2-46-avatar-fan",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "avatar-fan",
    "code": "V246",
    "num": "46",
    "name": "Avatar Stack Fan",
    "cn": "堆叠头像悬停散开 + 姓名浮标",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与反馈",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "typing",
      "layout",
      "data"
    ]
  },
  {
    "slug": "pro2-47-bell-alert",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "bell-alert",
    "code": "V247",
    "num": "47",
    "name": "Pendulum Alert Bell",
    "cn": "物理钟摆通知铃铛 + 角标清空",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与反馈",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "data"
    ]
  },
  {
    "slug": "pro2-48-inline-diff",
    "style": "studio",
    "pack": "pro2",
    "vol": 3,
    "id": "inline-diff",
    "code": "V248",
    "num": "48",
    "name": "Inline Diff Toggle",
    "cn": "代码/文案对比视图切换",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与反馈",
    "packLabel": "Pro Vol.2",
    "tags": [
      "spring",
      "rotate",
      "blur",
      "data"
    ]
  }
];

export const SECTIONS: DemoSection[] = [
  {
    "key": "pro-feedback",
    "name": "操作与反馈",
    "cat": "feedback",
    "type": "feedback",
    "label": "操作与反馈",
    "pack": "pro",
    "packLabel": "Pro",
    "vol": 1,
    "count": 6,
    "desc": "提交、确认、撤销、复制与状态反馈的物理弹簧变形",
    "slugs": [
      "pro-01-morph-submit",
      "pro-02-inline-confirm",
      "pro-03-undo-toast",
      "pro-04-live-status",
      "pro-05-copy-morph",
      "pro-06-selection-dock"
    ]
  },
  {
    "key": "pro-nav",
    "name": "导航与布局",
    "cat": "nav",
    "type": "nav",
    "label": "导航与布局",
    "pack": "pro",
    "packLabel": "Pro",
    "vol": 1,
    "count": 6,
    "desc": "标签、面包屑、菜单与抽屉的空间过渡",
    "slugs": [
      "pro-07-vercel-tabs",
      "pro-08-rubber-seg",
      "pro-09-spring-accordion",
      "pro-10-popover-menu",
      "pro-11-morph-search",
      "pro-12-animated-crumb"
    ]
  },
  {
    "key": "pro-form",
    "name": "输入与表单",
    "cat": "form",
    "type": "form",
    "label": "输入与表单",
    "pack": "pro",
    "packLabel": "Pro",
    "vol": 1,
    "count": 6,
    "desc": "搜索、内联编辑、分段控件与输入变形",
    "slugs": [
      "pro-13-inline-edit",
      "pro-14-filter-chips",
      "pro-15-upload-dz",
      "pro-16-tactile-otp",
      "pro-17-char-ring",
      "pro-18-float-pass"
    ]
  },
  {
    "key": "pro-data",
    "name": "列表与浮层",
    "cat": "data",
    "type": "data",
    "label": "列表与浮层",
    "pack": "pro",
    "packLabel": "Pro",
    "vol": 1,
    "count": 6,
    "desc": "列表、浮层、选择坞与拖拽排序",
    "slugs": [
      "pro-19-flip-drag",
      "pro-20-sonner-stack",
      "pro-21-cmd-palette",
      "pro-22-skeleton-fade",
      "pro-23-intent-hover",
      "pro-24-spring-split"
    ]
  },
  {
    "key": "curated-layout",
    "name": "布局与卡片",
    "cat": "layout",
    "type": "layout",
    "label": "布局与卡片",
    "pack": "curated",
    "packLabel": "Curated",
    "vol": 2,
    "count": 5,
    "desc": "FLIP 流式重排、卡片与内容容器的弹性布局",
    "slugs": [
      "curated-01-flip-col-filter",
      "curated-03-tilt-card",
      "curated-04-cart-badge",
      "curated-05-plan-picker",
      "curated-07-liquid-tab-pill"
    ]
  },
  {
    "key": "curated-ai",
    "name": "AI 与状态",
    "cat": "ai",
    "type": "ai",
    "label": "AI 与状态",
    "pack": "curated",
    "packLabel": "Curated",
    "vol": 2,
    "count": 4,
    "desc": "思考流、推理折叠与代理状态的第二语言",
    "slugs": [
      "curated-02-reasoning-accordion",
      "curated-09-thought-pill",
      "curated-10-segmented-progress",
      "curated-13-pixel-dissolve"
    ]
  },
  {
    "key": "curated-control",
    "name": "物理控制",
    "cat": "control",
    "type": "control",
    "label": "物理控制",
    "pack": "curated",
    "packLabel": "Curated",
    "vol": 2,
    "count": 5,
    "desc": "拨盘、惯性、选择与参数控制的真实手感",
    "slugs": [
      "curated-06-haptic-dial",
      "curated-08-magnetic-dock",
      "curated-11-inertia-wheel",
      "curated-12-liquid-gooey-fab",
      "curated-14-hold-biometric-ring"
    ]
  },
  {
    "key": "pro2-control",
    "name": "操作与控制",
    "cat": "control",
    "type": "control",
    "label": "操作与控制",
    "pack": "pro2",
    "packLabel": "Pro Vol.2",
    "vol": 3,
    "count": 6,
    "desc": "开关、分裂动作、长按销毁、步进与评分的弹簧反馈",
    "slugs": [
      "pro2-25-spring-switch",
      "pro2-26-split-action",
      "pro2-27-hold-destruct",
      "pro2-28-odometer-stepper",
      "pro2-29-star-rating",
      "pro2-30-pin-toggle"
    ]
  },
  {
    "key": "pro2-nav",
    "name": "导航与视图",
    "cat": "nav",
    "type": "nav",
    "label": "导航与视图",
    "pack": "pro2",
    "packLabel": "Pro Vol.2",
    "vol": 3,
    "count": 6,
    "desc": "侧栏导轨、共享浮层、分页、步骤向导与拖拽抽屉",
    "slugs": [
      "pro2-31-sidebar-rail",
      "pro2-32-shared-tooltip",
      "pro2-33-fluid-pagination",
      "pro2-34-step-wizard",
      "pro2-35-drag-sheet",
      "pro2-36-context-menu"
    ]
  },
  {
    "key": "pro2-picker",
    "name": "输入与选择",
    "cat": "picker",
    "type": "picker",
    "label": "输入与选择",
    "pack": "pro2",
    "packLabel": "Pro Vol.2",
    "vol": 3,
    "count": 6,
    "desc": "标签输入、双端滑块、色板、组合框与快捷键录制",
    "slugs": [
      "pro2-37-tag-input",
      "pro2-38-dual-range",
      "pro2-39-color-swatch",
      "pro2-40-combobox",
      "pro2-41-scrub-slider",
      "pro2-42-shortcut-rec"
    ]
  },
  {
    "key": "pro2-data",
    "name": "数据与反馈",
    "cat": "data",
    "type": "data",
    "label": "数据与反馈",
    "pack": "pro2",
    "packLabel": "Pro Vol.2",
    "vol": 3,
    "count": 6,
    "desc": "指标卡、筛选、转移卡、头像、提醒与内联差异",
    "slugs": [
      "pro2-43-metric-card",
      "pro2-44-filter-rows",
      "pro2-45-transfer-card",
      "pro2-46-avatar-fan",
      "pro2-47-bell-alert",
      "pro2-48-inline-diff"
    ]
  }
];

export const DEMO_BY_SLUG: Record<string, DemoMeta> = Object.fromEntries(DEMOS.map((d) => [d.slug, d]));
