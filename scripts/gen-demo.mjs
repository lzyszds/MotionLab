import fs from 'node:fs';

const all = JSON.parse(fs.readFileSync('./scripts/demos.json', 'utf8'));

// cat code -> DemoType (shared across packs)
const TYPE_BY_CAT = {
  feedback: 'feedback', nav: 'nav', form: 'form', data: 'data',
  ai: 'ai', control: 'control', layout: 'layout', picker: 'picker',
  pocket: 'pocket', sticker: 'sticker', tactile: 'tactile', ui: 'ui',
  'ext-nav': 'nav', 'ext-feedback': 'feedback', 'ext-form': 'form',
  command: 'control', upload: 'form', commerce: 'pocket', gallery: 'layout',
};

const PACK_META = {
  pro: { label: 'Pro', vol: 1 },
  curated: { label: 'Curated', vol: 2 },
  pro2: { label: 'Pro Vol.2', vol: 3 },
  tactile: { label: 'Tactile', vol: 4 },
  tactile2: { label: 'Tactile Vol.2', vol: 5 },
  ice: { label: 'Ice Glass', vol: 6 },
  liquid: { label: 'Ice Liquid', vol: 7 },
  neu: { label: 'Neu Ceramic', vol: 8 },
  geo: { label: 'Geo Contrast', vol: 9 },
  comic: { label: 'Pop Comic', vol: 10 },
};

// Section labels can differ per pack even for the same cat code.
const SECTION_LABEL = {
  'pro:feedback': { label: '操作与反馈', desc: '提交、确认、撤销、复制与状态反馈的物理弹簧变形' },
  'pro:nav': { label: '导航与布局', desc: '标签、面包屑、菜单与抽屉的空间过渡' },
  'pro:form': { label: '输入与表单', desc: '搜索、内联编辑、分段控件与输入变形' },
  'pro:data': { label: '列表与浮层', desc: '列表、浮层、选择坞与拖拽排序' },
  'curated:ai': { label: 'AI 与状态', desc: '思考流、推理折叠与代理状态的第二语言' },
  'curated:control': { label: '物理控制', desc: '拨盘、惯性、选择与参数控制的真实手感' },
  'curated:layout': { label: '布局与卡片', desc: 'FLIP 流式重排、卡片与内容容器的弹性布局' },
  'pro2:control': { label: '操作与控制', desc: '开关、分裂动作、长按销毁、步进与评分的弹簧反馈' },
  'pro2:nav': { label: '导航与视图', desc: '侧栏导轨、共享浮层、分页、步骤向导与拖拽抽屉' },
  'pro2:picker': { label: '输入与选择', desc: '标签输入、双端滑块、色板、组合框与快捷键录制' },
  'pro2:data': { label: '数据与反馈', desc: '指标卡、筛选、转移卡、头像、提醒与内联差异' },
  'tactile:pocket': { label: '磨砂插袋', desc: '半透明磨砂插袋、抽拉卡与票据核销的糖彩质感' },
  'tactile:sticker': { label: '模切贴纸', desc: '模切贴纸、反应条与贴附剥落的纸感边缘' },
  'tactile:tactile': { label: '触感反馈', desc: '按压、回弹与拟物触感的柔和手感' },
  'tactile:feedback': { label: '操作与反馈', desc: '马卡龙配色的提交、确认与状态反馈' },
  'tactile:ui': { label: '界面组件', desc: '卡片、列表与控件在糖彩玻璃下的形态' },
  'tactile2:pocket': { label: '磨砂插袋 · 进阶', desc: '进阶磨砂插袋与多层抽拉的糖彩质感' },
  'tactile2:sticker': { label: '模切贴纸 · 进阶', desc: '进阶模切贴纸与纸感剥落的边缘细节' },
  'tactile2:tactile': { label: '触感反馈 · 进阶', desc: '进阶按压、回弹与拟物触感' },
  'tactile2:feedback': { label: '操作与反馈 · 进阶', desc: '进阶马卡龙配色下的操作反馈' },
  'tactile2:ui': { label: '界面组件 · 进阶', desc: '进阶卡片、列表与糖彩玻璃控件' },
  'ice:picker': { label: '指令面板', desc: '全局指令面板与弹簧选框滑移' },
  'ice:nav': { label: '导航切换', desc: '液态分段切换器与冰蓝玻璃滑块' },
  'ice:feedback': { label: '反馈与浮层', desc: '液态吞噬上传、扇形通知堆栈与景深确认弹窗' },
  'ice:form': { label: '输入与表单', desc: '磁吸多选下拉框与实时校验设置表单' },
  'ice:pocket': { label: '价格卡片', desc: '计费开关、滚动价格与光学边缘扫光' },

  'ice:data': { label: '数据表格', desc: '排序表格、密钥保险库、权限矩阵与实时日志' },
  'ice:ext-nav': { label: '导航与流程', desc: '多步向导、滑动分页、面包屑与可展开目录树' },
  'ice:ext-feedback': { label: '通知与邀请', desc: '通知收件箱、快捷键速查、团队邀请与可用率状态条' },
  'ice:ext-form': { label: '筛选与选择', desc: '日期范围选择器、评论 @ 提及与多步表单' },
  'ice:layout': { label: '布局与抽屉', desc: '液态玻璃手风琴、景深侧滑编辑抽屉与弹簧骨架屏' },
  'ice:control': { label: '控制矩阵', desc: 'RBAC 权限矩阵与按键实时点亮的快捷键速查' },
  'liquid:feedback': { label: '冰蓝液态', desc: '呼吸感空状态与液态吞噬拖拽区' },
  'neu:command': { label: '指令与输入', desc: '凹槽搜索与 OLED 驱动的命令行交互' },
  'neu:control': { label: '硬件控制', desc: '键盘、开关、滑块与混音器的拟物手感' },
  'neu:upload': { label: '上传与标签', desc: '上传队列、标签输入与数据采集' },
  'neu:data': { label: '数据与反馈', desc: '手风琴、分页、告警、密钥与未保存栏' },
  'geo:command': { label: '指令与导航', desc: '曜黑指令面板、分页与多语言代码' },
  'geo:commerce': { label: '价格与表单', desc: '定价切换、额度看板与多步向导' },
  'geo:data': { label: '数据与表格', desc: '状态筛选、批量操作与日期区间' },
  'geo:feedback': { label: '反馈与内容', desc: '横幅堆栈、通知、手风琴与骨架' },
  'comic:command': { label: '表单与输入', desc: '密码强度、双滑块与多选标签' },
  'comic:data': { label: '数据与分页', desc: '仪表、分页与目录树' },
  'comic:feedback': { label: '反馈与状态', desc: '通知、横幅、评分与骨架' },
  'comic:gallery': { label: '展示与流程', desc: '上传队列、向导、头像与视图切换' },
};

// Keyword-driven motion tags
function tags(d) {
  const t = new Set();
  const s = (d.name + ' ' + d.cn + ' ' + d.css).toLowerCase();
  if (/spring|弹|bounce|jelly/.test(s)) t.add('spring');
  if (/magnet|磁|dock/.test(s)) t.add('magnetic');
  if (/drag|swipe|pull|拖|拽|fling/.test(s)) t.add('drag');
  if (/rotate|spin|dial|wheel|旋|haptic/.test(s)) t.add('rotate');
  if (/particle|粒子|spark|burst|爆/.test(s)) t.add('particle');
  if (/liquid|goo|fluid|液|gooey/.test(s)) t.add('liquid');
  if (/glow|light|shine|spot|光|blur|filter: ?blur/.test(s)) t.add('blur');
  if (/type|stream|token|cursor|打字|biometric/.test(s)) t.add('typing');
  if (/morph|deform|变形/.test(s)) t.add('morph');
  if (/flip/.test(s)) t.add('flip');
  if (/inertia|惯/.test(s)) t.add('inertia');
  if (/stagger|sequence|accordion|折叠/.test(s)) t.add('stagger');
  if (/grid|layout|重排|card/.test(s)) t.add('layout');
  t.add(d.cat);
  return [...t];
}

const CODE_PREFIX = { pro: 'P', curated: 'C', pro2: 'V2', tactile: 'T', tactile2: 'T2', ice: 'I', liquid: 'L', neu: 'N', geo: 'G', comic: 'K' };

const out = [];
for (const d of all) {
  const meta = PACK_META[d.pack];
  out.push({
    slug: `${d.pack}-${d.num}-${d.id}`,
    style: d.style,
    pack: d.pack,
    vol: meta.vol,
    id: d.id,
    code: `${CODE_PREFIX[d.pack]}${d.num}`,
    num: d.num,
    name: d.name,
    cn: d.catName ?? d.cn,
    cat: d.cat,
    type: TYPE_BY_CAT[d.cat],
    sectionLabel: (SECTION_LABEL[`${d.pack}:${d.cat}`] || {}).label || d.cat,
    packLabel: meta.label,
    tags: tags(d),
    html: d.html,
    css: d.cssScoped ? d.css.replace(/(^|\})\s*body\s*(?=[,{])/g, '$1 .mstage body') : d.css,
    init: d.init,
  });
}

const PACKS = Object.keys(PACK_META);

// Sections: one per (pack, cat), preserving demo order; group order follows packs.
const SECTIONS_ORDERED = [
  'ice-picker', 'ice-nav', 'ice-feedback', 'ice-form', 'ice-ext-form', 'ice-pocket',
  'ice-data', 'ice-control', 'ice-layout', 'ice-ext-nav', 'liquid-feedback',
  'neu-command', 'neu-control', 'neu-upload', 'neu-data',
  'geo-command', 'geo-commerce', 'geo-data', 'geo-feedback',
  'comic-command', 'comic-data', 'comic-feedback', 'comic-gallery',
];
const sections = [];
for (const pack of PACKS) {
  const present = [...new Set(out.filter((x) => x.pack === pack).map((x) => x.cat))];
  const ordered = SECTIONS_ORDERED.filter((k) => k.startsWith(pack + '-'));
  const keys = ordered.length ? ordered : present.map((cat) => `${pack}-${cat}`);
  for (const key of keys) {
    const cat = key.slice(key.indexOf('-') + 1);
    const items = out.filter((x) => x.pack === pack && x.cat === cat);
    const meta = SECTION_LABEL[`${pack}:${cat}`] || { label: cat, desc: '' };
    sections.push({
      key,
      name: meta.label,
      cat,
      type: TYPE_BY_CAT[cat],
      label: meta.label,
      pack,
      packLabel: PACK_META[pack].label,
      vol: PACK_META[pack].vol,
      count: items.length,
      desc: meta.desc,
      slugs: items.map((i) => i.slug),
    });
  }
}

const TYPE_UNION = `'feedback' | 'nav' | 'form' | 'data'
  | 'ai' | 'control' | 'layout'
  | 'picker' | 'pocket' | 'sticker' | 'tactile' | 'ui'`;

const DEMO_IFACE = `/** Everything the listing needs. The component's own markup, CSS and init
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
  css: string;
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
}`;

function writeModule(path, style, list) {
  const secs = sections.filter((s) => list.some((d) => d.pack === s.pack));
  const header = style === 'studio'
    ? `// AUTO-GENERATED from references/motion-studio-pro*.html / curated via scripts/extract-demos.mjs
// Do not edit by hand. Run: pnpm data
/* eslint-disable */`
    : `// AUTO-GENERATED from references/motion-studio-tactile*.html via scripts/extract-demos.mjs
// Do not edit by hand. Run: pnpm data
/* eslint-disable */`;
  const ts = `${header}
import type { StyleKey } from './styles';

export type DemoType =
  | ${TYPE_UNION};

${DEMO_IFACE}

export const DEMOS: DemoMeta[] = ${JSON.stringify(list.map(({ html: _html, css: _css, init: _init, ...meta }) => meta), null, 2)};

export const SECTIONS: DemoSection[] = ${JSON.stringify(secs, null, 2)};

export const DEMO_BY_SLUG: Record<string, DemoMeta> = Object.fromEntries(DEMOS.map((d) => [d.slug, d]));
`;
  fs.writeFileSync(path, ts);

  // Payload: the only heavy part, bundled as its own chunk per family.
  const payload = Object.fromEntries(list.map((d) => [d.slug, { html: d.html, css: d.css, init: d.init }]));
  const payloadTs = `// AUTO-GENERATED payload (markup, CSS, init). Do not edit by hand. Run: pnpm data
/* eslint-disable */
import type { DemoPayload } from './${path.split('/').pop().replace('.ts', '')}';

export const PAYLOAD_BY_SLUG: Record<string, DemoPayload> = ${JSON.stringify(payload, null, 2)};
`;
  fs.writeFileSync(path.replace('.generated.ts', '.payload.ts'), payloadTs);
  return secs;
}

const MODULE_BY_STYLE = {
  studio: './src/data/demos.generated.ts',
  macaron: './src/data/macaron.generated.ts',
  ice: './src/data/ice.generated.ts',
  neu: './src/data/neu.generated.ts',
  geo: './src/data/geo.generated.ts',
  comic: './src/data/comic.generated.ts',
};

for (const [style, path] of Object.entries(MODULE_BY_STYLE)) {
  const list = out.filter((d) => d.style === style);
  const secs = writeModule(path, style, list);
  console.log(style, ':', list.length, 'demos,', secs.length, 'sections');
  console.log('  ', secs.map((s) => `${s.key}(${s.count})`).join(' | '));
}
