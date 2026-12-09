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
    "slug": "neu-06-command-palette",
    "style": "neu",
    "pack": "neu",
    "vol": 8,
    "id": "command-palette",
    "code": "N06",
    "num": "06",
    "name": "OLED Command Palette",
    "cn": "OLED 全局指令面板",
    "cat": "command",
    "type": "control",
    "sectionLabel": "指令与输入",
    "packLabel": "Neu Ceramic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "command"
    ]
  },
  {
    "slug": "neu-07-pin-lock",
    "style": "neu",
    "pack": "neu",
    "vol": 8,
    "id": "pin-lock",
    "code": "N07",
    "num": "07",
    "name": "Ceramic Pin Lock",
    "cn": "陶瓷数字密码锁",
    "cat": "control",
    "type": "control",
    "sectionLabel": "硬件控制",
    "packLabel": "Neu Ceramic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "control"
    ]
  },
  {
    "slug": "neu-08-power-panel",
    "style": "neu",
    "pack": "neu",
    "vol": 8,
    "id": "power-panel",
    "code": "N08",
    "num": "08",
    "name": "Power Draw Panel",
    "cn": "多路电源功率面板",
    "cat": "control",
    "type": "control",
    "sectionLabel": "硬件控制",
    "packLabel": "Neu Ceramic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "control"
    ]
  },
  {
    "slug": "neu-09-time-setter",
    "style": "neu",
    "pack": "neu",
    "vol": 8,
    "id": "time-setter",
    "code": "N09",
    "num": "09",
    "name": "Ceramic Time Setter",
    "cn": "陶瓷时间设定器",
    "cat": "control",
    "type": "control",
    "sectionLabel": "硬件控制",
    "packLabel": "Neu Ceramic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "control"
    ]
  },
  {
    "slug": "neu-10-upload-queue",
    "style": "neu",
    "pack": "neu",
    "vol": 8,
    "id": "upload-queue",
    "code": "N10",
    "num": "10",
    "name": "Well Upload Queue",
    "cn": "凹槽文件上传队列",
    "cat": "upload",
    "type": "form",
    "sectionLabel": "上传与标签",
    "packLabel": "Neu Ceramic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "upload"
    ]
  },
  {
    "slug": "neu-11-tag-input",
    "style": "neu",
    "pack": "neu",
    "vol": 8,
    "id": "tag-input",
    "code": "N11",
    "num": "11",
    "name": "Emboss Tag Input",
    "cn": "凹槽多选标签框",
    "cat": "upload",
    "type": "form",
    "sectionLabel": "上传与标签",
    "packLabel": "Neu Ceramic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "upload"
    ]
  },
  {
    "slug": "neu-12-telemetry-gauge",
    "style": "neu",
    "pack": "neu",
    "vol": 8,
    "id": "telemetry-gauge",
    "code": "N12",
    "num": "12",
    "name": "OLED Telemetry Gauge",
    "cn": "OLED 硬件遥测仪表",
    "cat": "upload",
    "type": "form",
    "sectionLabel": "上传与标签",
    "packLabel": "Neu Ceramic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "upload"
    ]
  },
  {
    "slug": "neu-13-ceramic-accordion",
    "style": "neu",
    "pack": "neu",
    "vol": 8,
    "id": "ceramic-accordion",
    "code": "N13",
    "num": "13",
    "name": "Ceramic Accordion",
    "cn": "陶瓷折叠手风琴",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与反馈",
    "packLabel": "Neu Ceramic",
    "tags": [
      "spring",
      "typing",
      "stagger",
      "layout",
      "data"
    ]
  },
  {
    "slug": "neu-14-pager",
    "style": "neu",
    "pack": "neu",
    "vol": 8,
    "id": "pager",
    "code": "N14",
    "num": "14",
    "name": "Ceramic Pager",
    "cn": "陶瓷分页与页容控制",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与反馈",
    "packLabel": "Neu Ceramic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "data"
    ]
  },
  {
    "slug": "neu-15-reset-panel",
    "style": "neu",
    "pack": "neu",
    "vol": 8,
    "id": "reset-panel",
    "code": "N15",
    "num": "15",
    "name": "Factory Reset Panel",
    "cn": "高危重置确认面板",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与反馈",
    "packLabel": "Neu Ceramic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "data"
    ]
  },
  {
    "slug": "neu-16-balance-mixer",
    "style": "neu",
    "pack": "neu",
    "vol": 8,
    "id": "balance-mixer",
    "code": "N16",
    "num": "16",
    "name": "Stereo Balance Mixer",
    "cn": "立体声平衡混音器",
    "cat": "control",
    "type": "control",
    "sectionLabel": "硬件控制",
    "packLabel": "Neu Ceramic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "control"
    ]
  },
  {
    "slug": "neu-17-alert-inbox",
    "style": "neu",
    "pack": "neu",
    "vol": 8,
    "id": "alert-inbox",
    "code": "N17",
    "num": "17",
    "name": "Hardware Alert Inbox",
    "cn": "硬件告警通知箱",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与反馈",
    "packLabel": "Neu Ceramic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "data"
    ]
  },
  {
    "slug": "neu-18-key-vault",
    "style": "neu",
    "pack": "neu",
    "vol": 8,
    "id": "key-vault",
    "code": "N18",
    "num": "18",
    "name": "OLED Key Vault",
    "cn": "OLED 密钥保险盒",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与反馈",
    "packLabel": "Neu Ceramic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "data"
    ]
  },
  {
    "slug": "neu-19-key-monitor",
    "style": "neu",
    "pack": "neu",
    "vol": 8,
    "id": "key-monitor",
    "code": "N19",
    "num": "19",
    "name": "Live Key Monitor",
    "cn": "陶瓷按键实时监控",
    "cat": "control",
    "type": "control",
    "sectionLabel": "硬件控制",
    "packLabel": "Neu Ceramic",
    "tags": [
      "spring",
      "typing",
      "layout",
      "control"
    ]
  },
  {
    "slug": "neu-20-config-bar",
    "style": "neu",
    "pack": "neu",
    "vol": 8,
    "id": "config-bar",
    "code": "N20",
    "num": "20",
    "name": "Config Dirty Bar",
    "cn": "设备配置与未保存栏",
    "cat": "data",
    "type": "data",
    "sectionLabel": "数据与反馈",
    "packLabel": "Neu Ceramic",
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
    "key": "neu-command",
    "name": "指令与输入",
    "cat": "command",
    "type": "control",
    "label": "指令与输入",
    "pack": "neu",
    "packLabel": "Neu Ceramic",
    "vol": 8,
    "count": 1,
    "desc": "凹槽搜索与 OLED 驱动的命令行交互",
    "slugs": [
      "neu-06-command-palette"
    ]
  },
  {
    "key": "neu-control",
    "name": "硬件控制",
    "cat": "control",
    "type": "control",
    "label": "硬件控制",
    "pack": "neu",
    "packLabel": "Neu Ceramic",
    "vol": 8,
    "count": 5,
    "desc": "键盘、开关、滑块与混音器的拟物手感",
    "slugs": [
      "neu-07-pin-lock",
      "neu-08-power-panel",
      "neu-09-time-setter",
      "neu-16-balance-mixer",
      "neu-19-key-monitor"
    ]
  },
  {
    "key": "neu-upload",
    "name": "上传与标签",
    "cat": "upload",
    "type": "form",
    "label": "上传与标签",
    "pack": "neu",
    "packLabel": "Neu Ceramic",
    "vol": 8,
    "count": 3,
    "desc": "上传队列、标签输入与数据采集",
    "slugs": [
      "neu-10-upload-queue",
      "neu-11-tag-input",
      "neu-12-telemetry-gauge"
    ]
  },
  {
    "key": "neu-data",
    "name": "数据与反馈",
    "cat": "data",
    "type": "data",
    "label": "数据与反馈",
    "pack": "neu",
    "packLabel": "Neu Ceramic",
    "vol": 8,
    "count": 6,
    "desc": "手风琴、分页、告警、密钥与未保存栏",
    "slugs": [
      "neu-13-ceramic-accordion",
      "neu-14-pager",
      "neu-15-reset-panel",
      "neu-17-alert-inbox",
      "neu-18-key-vault",
      "neu-20-config-bar"
    ]
  }
];

export const DEMO_BY_SLUG: Record<string, DemoMeta> = Object.fromEntries(DEMOS.map((d) => [d.slug, d]));
