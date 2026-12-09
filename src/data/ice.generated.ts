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
    "slug": "ice-01-command",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "command",
    "code": "I01",
    "num": "01",
    "name": "Command Palette",
    "cn": "全局指令面板 ⌘K",
    "cat": "picker",
    "type": "picker",
    "sectionLabel": "指令面板",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "rotate",
      "liquid",
      "blur",
      "typing",
      "layout",
      "picker"
    ]
  },
  {
    "slug": "ice-02-segmented-tabs",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "segmented-tabs",
    "code": "I02",
    "num": "02",
    "name": "Liquid Segmented Tabs",
    "cn": "液态分段切换器",
    "cat": "nav",
    "type": "nav",
    "sectionLabel": "导航切换",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "rotate",
      "liquid",
      "blur",
      "typing",
      "stagger",
      "layout",
      "nav"
    ]
  },
  {
    "slug": "ice-03-liquid-dropzone",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "liquid-dropzone",
    "code": "I03",
    "num": "03",
    "name": "Liquid Bézier Dropzone",
    "cn": "液态吞噬上传队列",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "反馈与浮层",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "rotate",
      "liquid",
      "blur",
      "typing",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "ice-04-multi-select",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "multi-select",
    "code": "I04",
    "num": "04",
    "name": "Magnetic Multi-Select",
    "cn": "搜索多选下拉框",
    "cat": "form",
    "type": "form",
    "sectionLabel": "输入与表单",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "magnetic",
      "rotate",
      "liquid",
      "blur",
      "typing",
      "layout",
      "form"
    ]
  },
  {
    "slug": "ice-05-toast-deck",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "toast-deck",
    "code": "I05",
    "num": "05",
    "name": "3D Fan-Out Toasts",
    "cn": "3D 扇形堆栈通知",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "反馈与浮层",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "rotate",
      "liquid",
      "blur",
      "typing",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "ice-06-confirm-modal",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "confirm-modal",
    "code": "I06",
    "num": "06",
    "name": "Depth-Blur Confirm Modal",
    "cn": "景深模糊确认弹窗",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "反馈与浮层",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "rotate",
      "liquid",
      "blur",
      "typing",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "ice-07-pricing-cards",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "pricing-cards",
    "code": "I07",
    "num": "07",
    "name": "Specular Pricing Cards",
    "cn": "月付/年付价格卡",
    "cat": "pocket",
    "type": "pocket",
    "sectionLabel": "价格卡片",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "rotate",
      "liquid",
      "blur",
      "typing",
      "layout",
      "pocket"
    ]
  },
  {
    "slug": "ice-08-edit-drawer",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "edit-drawer",
    "code": "I08",
    "num": "08",
    "name": "Slide-Over Edit Drawer",
    "cn": "景深侧滑编辑抽屉",
    "cat": "layout",
    "type": "layout",
    "sectionLabel": "布局与抽屉",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "rotate",
      "liquid",
      "blur",
      "typing",
      "layout"
    ]
  },
  {
    "slug": "ice-09-sortable-table",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "sortable-table",
    "code": "I09",
    "num": "09",
    "name": "Sortable Table + Bulk Bar",
    "cn": "排序表格与批量栏",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据表格",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "rotate",
      "liquid",
      "blur",
      "typing",
      "layout",
      "data"
    ]
  },
  {
    "slug": "ice-10-settings-form",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "settings-form",
    "code": "I10",
    "num": "10",
    "name": "Validated Settings Form",
    "cn": "实时校验设置表单",
    "cat": "form",
    "type": "form",
    "sectionLabel": "输入与表单",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "rotate",
      "liquid",
      "blur",
      "typing",
      "layout",
      "form"
    ]
  },
  {
    "slug": "ice-11-date-range",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "date-range",
    "code": "I11",
    "num": "11",
    "name": "Date Range Picker",
    "cn": "智能日期范围选择器",
    "cat": "ext-form",
    "type": "form",
    "sectionLabel": "筛选与选择",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "liquid",
      "typing",
      "layout",
      "ext-form"
    ]
  },
  {
    "slug": "ice-12-wizard",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "wizard",
    "code": "I12",
    "num": "12",
    "name": "Multi-Step Wizard",
    "cn": "多步引导向导",
    "cat": "ext-nav",
    "type": "nav",
    "sectionLabel": "导航与流程",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "liquid",
      "typing",
      "layout",
      "ext-nav"
    ]
  },
  {
    "slug": "ice-13-accordion",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "accordion",
    "code": "I13",
    "num": "13",
    "name": "Liquid Glass Accordion",
    "cn": "液态玻璃手风琴",
    "cat": "layout",
    "type": "layout",
    "sectionLabel": "布局与抽屉",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "rotate",
      "liquid",
      "typing",
      "stagger",
      "layout"
    ]
  },
  {
    "slug": "ice-14-context-menu",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "context-menu",
    "code": "I14",
    "num": "14",
    "name": "Specular Context Menu",
    "cn": "光学右键上下文菜单",
    "cat": "picker",
    "type": "picker",
    "sectionLabel": "指令面板",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "liquid",
      "blur",
      "typing",
      "picker"
    ]
  },
  {
    "slug": "ice-15-pill-pagination",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "pill-pagination",
    "code": "I15",
    "num": "15",
    "name": "Gliding Pill Pagination",
    "cn": "滑块分页导航条",
    "cat": "nav",
    "type": "nav",
    "sectionLabel": "导航切换",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "liquid",
      "typing",
      "layout",
      "nav"
    ]
  },
  {
    "slug": "ice-16-breadcrumb",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "breadcrumb",
    "code": "I16",
    "num": "16",
    "name": "Elastic Breadcrumb",
    "cn": "动态伸缩面包屑",
    "cat": "nav",
    "type": "nav",
    "sectionLabel": "导航切换",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "liquid",
      "typing",
      "layout",
      "nav"
    ]
  },
  {
    "slug": "ice-18-mention-comment",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "mention-comment",
    "code": "I18",
    "num": "18",
    "name": "Comment + @Mention",
    "cn": "评论框与 @提及浮层",
    "cat": "ext-form",
    "type": "form",
    "sectionLabel": "筛选与选择",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "liquid",
      "blur",
      "typing",
      "layout",
      "ext-form"
    ]
  },
  {
    "slug": "ice-19-inbox",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "inbox",
    "code": "I19",
    "num": "19",
    "name": "Notification Inbox",
    "cn": "通知中心收件箱",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "反馈与浮层",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "liquid",
      "typing",
      "feedback"
    ]
  },
  {
    "slug": "ice-21-rbac-matrix",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "rbac-matrix",
    "code": "I21",
    "num": "21",
    "name": "RBAC Permission Matrix",
    "cn": "RBAC 权限矩阵",
    "cat": "control",
    "type": "control",
    "sectionLabel": "控制矩阵",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "liquid",
      "typing",
      "layout",
      "control"
    ]
  },
  {
    "slug": "ice-25-shortcuts",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "shortcuts",
    "code": "I25",
    "num": "25",
    "name": "Keyboard Shortcuts",
    "cn": "交互式快捷键速查表",
    "cat": "control",
    "type": "control",
    "sectionLabel": "控制矩阵",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "liquid",
      "typing",
      "layout",
      "control"
    ]
  },
  {
    "slug": "ice-26-team-invite",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "team-invite",
    "code": "I26",
    "num": "26",
    "name": "Team Invite Card",
    "cn": "团队成员邀请卡",
    "cat": "form",
    "type": "form",
    "sectionLabel": "输入与表单",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "liquid",
      "typing",
      "layout",
      "form"
    ]
  },
  {
    "slug": "ice-27-uptime",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "uptime",
    "code": "I27",
    "num": "27",
    "name": "Uptime Status Bar",
    "cn": "30 天可用率状态条",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据表格",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "liquid",
      "typing",
      "layout",
      "data"
    ]
  },
  {
    "slug": "ice-28-skeleton-morph",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "skeleton-morph",
    "code": "I28",
    "num": "28",
    "name": "Skeleton Morph",
    "cn": "折射骨架屏平滑过渡",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "反馈与浮层",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "liquid",
      "blur",
      "typing",
      "morph",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "ice-29-tree-nav",
    "style": "ice",
    "pack": "ice",
    "vol": 6,
    "id": "tree-nav",
    "code": "I29",
    "num": "29",
    "name": "Expandable Tree Nav",
    "cn": "可展开树形目录导航",
    "cat": "nav",
    "type": "nav",
    "sectionLabel": "导航切换",
    "packLabel": "Ice Glass",
    "tags": [
      "spring",
      "liquid",
      "blur",
      "typing",
      "layout",
      "nav"
    ]
  },
  {
    "slug": "liquid-01-breathing-empty",
    "style": "ice",
    "pack": "liquid",
    "vol": 7,
    "id": "breathing-empty",
    "code": "L01",
    "num": "01",
    "name": "Breathing Empty State",
    "cn": "呼吸感空状态",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "冰蓝液态",
    "packLabel": "Ice Liquid",
    "tags": [
      "rotate",
      "blur",
      "typing",
      "layout",
      "feedback"
    ]
  },
  {
    "slug": "liquid-02-liquid-dropzone",
    "style": "ice",
    "pack": "liquid",
    "vol": 7,
    "id": "liquid-dropzone",
    "code": "L02",
    "num": "02",
    "name": "Liquid Dropzone Swallow",
    "cn": "液态拖拽吞噬",
    "cat": "feedback",
    "type": "feedback",
    "sectionLabel": "冰蓝液态",
    "packLabel": "Ice Liquid",
    "tags": [
      "drag",
      "rotate",
      "liquid",
      "blur",
      "typing",
      "layout",
      "feedback"
    ]
  }
];

export const SECTIONS: DemoSection[] = [
  {
    "key": "ice-picker",
    "name": "指令面板",
    "cat": "picker",
    "type": "picker",
    "label": "指令面板",
    "pack": "ice",
    "packLabel": "Ice Glass",
    "vol": 6,
    "count": 2,
    "desc": "全局指令面板与弹簧选框滑移",
    "slugs": [
      "ice-01-command",
      "ice-14-context-menu"
    ]
  },
  {
    "key": "ice-nav",
    "name": "导航切换",
    "cat": "nav",
    "type": "nav",
    "label": "导航切换",
    "pack": "ice",
    "packLabel": "Ice Glass",
    "vol": 6,
    "count": 4,
    "desc": "液态分段切换器与冰蓝玻璃滑块",
    "slugs": [
      "ice-02-segmented-tabs",
      "ice-15-pill-pagination",
      "ice-16-breadcrumb",
      "ice-29-tree-nav"
    ]
  },
  {
    "key": "ice-feedback",
    "name": "反馈与浮层",
    "cat": "feedback",
    "type": "feedback",
    "label": "反馈与浮层",
    "pack": "ice",
    "packLabel": "Ice Glass",
    "vol": 6,
    "count": 5,
    "desc": "液态吞噬上传、扇形通知堆栈与景深确认弹窗",
    "slugs": [
      "ice-03-liquid-dropzone",
      "ice-05-toast-deck",
      "ice-06-confirm-modal",
      "ice-19-inbox",
      "ice-28-skeleton-morph"
    ]
  },
  {
    "key": "ice-form",
    "name": "输入与表单",
    "cat": "form",
    "type": "form",
    "label": "输入与表单",
    "pack": "ice",
    "packLabel": "Ice Glass",
    "vol": 6,
    "count": 3,
    "desc": "磁吸多选下拉框与实时校验设置表单",
    "slugs": [
      "ice-04-multi-select",
      "ice-10-settings-form",
      "ice-26-team-invite"
    ]
  },
  {
    "key": "ice-ext-form",
    "name": "筛选与选择",
    "cat": "ext-form",
    "type": "form",
    "label": "筛选与选择",
    "pack": "ice",
    "packLabel": "Ice Glass",
    "vol": 6,
    "count": 2,
    "desc": "日期范围选择器、评论 @ 提及与多步表单",
    "slugs": [
      "ice-11-date-range",
      "ice-18-mention-comment"
    ]
  },
  {
    "key": "ice-pocket",
    "name": "价格卡片",
    "cat": "pocket",
    "type": "pocket",
    "label": "价格卡片",
    "pack": "ice",
    "packLabel": "Ice Glass",
    "vol": 6,
    "count": 1,
    "desc": "计费开关、滚动价格与光学边缘扫光",
    "slugs": [
      "ice-07-pricing-cards"
    ]
  },
  {
    "key": "ice-data",
    "name": "数据表格",
    "cat": "data",
    "type": "data",
    "label": "数据表格",
    "pack": "ice",
    "packLabel": "Ice Glass",
    "vol": 6,
    "count": 2,
    "desc": "排序表格、密钥保险库、权限矩阵与实时日志",
    "slugs": [
      "ice-09-sortable-table",
      "ice-27-uptime"
    ]
  },
  {
    "key": "ice-control",
    "name": "控制矩阵",
    "cat": "control",
    "type": "control",
    "label": "控制矩阵",
    "pack": "ice",
    "packLabel": "Ice Glass",
    "vol": 6,
    "count": 2,
    "desc": "RBAC 权限矩阵与按键实时点亮的快捷键速查",
    "slugs": [
      "ice-21-rbac-matrix",
      "ice-25-shortcuts"
    ]
  },
  {
    "key": "ice-layout",
    "name": "布局与抽屉",
    "cat": "layout",
    "type": "layout",
    "label": "布局与抽屉",
    "pack": "ice",
    "packLabel": "Ice Glass",
    "vol": 6,
    "count": 2,
    "desc": "液态玻璃手风琴、景深侧滑编辑抽屉与弹簧骨架屏",
    "slugs": [
      "ice-08-edit-drawer",
      "ice-13-accordion"
    ]
  },
  {
    "key": "ice-ext-nav",
    "name": "导航与流程",
    "cat": "ext-nav",
    "type": "nav",
    "label": "导航与流程",
    "pack": "ice",
    "packLabel": "Ice Glass",
    "vol": 6,
    "count": 1,
    "desc": "多步向导、滑动分页、面包屑与可展开目录树",
    "slugs": [
      "ice-12-wizard"
    ]
  },
  {
    "key": "liquid-feedback",
    "name": "冰蓝液态",
    "cat": "feedback",
    "type": "feedback",
    "label": "冰蓝液态",
    "pack": "liquid",
    "packLabel": "Ice Liquid",
    "vol": 7,
    "count": 2,
    "desc": "呼吸感空状态与液态吞噬拖拽区",
    "slugs": [
      "liquid-01-breathing-empty",
      "liquid-02-liquid-dropzone"
    ]
  }
];

export const DEMO_BY_SLUG: Record<string, DemoMeta> = Object.fromEntries(DEMOS.map((d) => [d.slug, d]));
