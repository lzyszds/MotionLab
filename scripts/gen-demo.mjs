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
    cssSrc: d.css,
    init: d.init,
  });
}

/* =========================================================================
   Family isolation.

   Every mount of a demo's markup carries its family's stage class
   (`.stage.style-<f>`: the app's previews, the detail stage, the snapshots
   and every export). A family's stylesheet is keyed to its own family — and
   to nothing else — so any number of families can share one document.

   The sources were not isolated: the ceramic / geo / comic records each
   shipped the same stylesheet (every `.neu-*`, `.geo-*`, `.comic-*` rule),
   the studio / macaron rules were bare classes (`.d01-btn`, `.is-on`), and
   the injected sheets all target `.stage.…` — so a page holding two families
   simply let the last sheet win. Every family now gets:

   1. Prefixed class names: `.d01-btn` → `.st-d01-btn`. The app's own classes
      (`is-*`, `has-*`, `mstage`, `ml-*`, `split-*`, `detail-*`, Tailwind's
      `w-*` / `hover:…`) are left as they are, as is anything already prefixed.
   2. Prefixed `@keyframes` names, and the same rename in every `animation:`
      / `animation-name:` reference (CSS, markup, `init`).
   3. Prefixed `@property` / `@counter-style` names: a second declaration
      under the same name is dropped, so the first family would otherwise own
      the others' custom properties.
   4. Scoping: each selector is keyed to `.stage.style-<f>` through
      `:where()`, so the specificity each rule was written with is kept.
   ========================================================================= */

const FAMILY_PREFIX = { studio: 'st', macaron: 'mc', ice: 'ic', neu: 'nu', geo: 'go', comic: 'cm' };

/** The app's own classes, which a snapshot's or an export's stage may share. */
const APP_CLASSES = /^(is-|has-|mstage$|style-|mcat$|ml-|split-|detail-)/;

/* The demos use Tailwind utilities in their markup (`text-xs`, `rounded-full`,
   `text-[10px]`, `hover:bg-…`). The page loads Tailwind, and the exports ship
   it too, so these names are shared on purpose: prefixing them would leave
   the markup wearing a class no Tailwind build has. The list is the utility
   families the sources use; `tw-…` below is matched by its first segment. */
const TAILWIND = new Set([
  'flex', 'grid', 'block', 'inline', 'inline-block', 'inline-flex', 'hidden', 'contents', 'table', 'list-item',
  'static', 'fixed', 'absolute', 'relative', 'sticky', 'isolate', 'container', 'columns', 'float', 'clear',
  'object', 'overflow', 'overscroll', 'visible', 'invisible', 'collapse', 'z', 'col', 'row', 'grid-cols',
  'grid-rows', 'auto-rows', 'gap', 'space-x', 'space-y', 'divide', 'place', 'items', 'justify', 'content',
  'self', 'order', 'basis', 'grow', 'shrink', 'font', 'text', 'leading', 'tracking', 'list', 'decoration',
  'underline', 'overline', 'line-through', 'no-underline', 'uppercase', 'lowercase', 'capitalize', 'normal-case',
  'truncate', 'whitespace', 'break', 'hyphens', 'w', 'h', 'min-w', 'min-h', 'max-w', 'max-h', 'size',
  'p', 'px', 'py', 'pt', 'pb', 'pl', 'pr', 'm', 'mx', 'my', 'mt', 'mb', 'ml', 'mr', 'rounded', 'border',
  'ring', 'outline', 'bg', 'from', 'via', 'to', 'fill', 'stroke', 'shadow', 'opacity', 'mix-blend', 'backdrop',
  'filter', 'blur', 'brightness', 'contrast', 'drop-shadow', 'grayscale', 'hue-rotate', 'invert', 'saturate',
  'sepia', 'transition', 'duration', 'ease', 'delay', 'animate', 'origin', 'scale', 'rotate', 'translate',
  'skew', 'transform', 'accent', 'appearance', 'cursor', 'caret', 'pointer-events', 'select', 'snap',
  'scroll', 'touch', 'will-change', 'aspect', 'backface', 'perspective', 'prose', 'sr-only', 'not-sr-only',
  'sr',
]);

/** Single-word layout utilities: no other family uses them as components. */
const TW_WORDS = new Set([
  'flex', 'grid', 'block', 'inline', 'hidden', 'contents', 'table', 'relative', 'absolute', 'fixed', 'sticky', 'static',
  'truncate', 'underline', 'italic', 'uppercase', 'lowercase', 'capitalize', 'isolate', 'container', 'rounded', 'shadow',
  'ring', 'border', 'outline', 'grow', 'shrink', 'transition', 'transform', 'resize', 'antialiased', 'invisible', 'visible',
]);
/** A Tailwind utility: a single-word layout keyword, or a dashed utility whose
    first segment is a known utility family (`text-xs`, `bg-[…]`, `hover:…`).
    The literal literals are matched whole, so `resize-none` and `touch-pan-y`
    are utilities too. */
const TW_WHOLE = new Set([
  'resize-none', 'resize-x', 'resize-y', 'cursor-pointer', 'cursor-default', 'cursor-not-allowed',
  'pointer-events-none', 'pointer-events-auto', 'select-none', 'select-all', 'select-text',
  'touch-auto', 'touch-none', 'touch-pan-x', 'touch-pan-y', 'touch-pan-left', 'touch-pan-right',
  'touch-pan-up', 'touch-pan-down', 'touch-manipulation', 'will-change-auto', 'will-change-scroll',
]);
function isTailwind(name) {
  if (/^-?[a-z]+:/.test(name)) return true;
  if (TW_WORDS.has(name) || TW_WHOLE.has(name)) return true;
  const first = name.replace(/^-/, '').split('-')[0];
  return TAILWIND.has(first) && /-/.test(name);
}

/** `animation:` / `animation-name:` values. */
const ANIM_NAME = /(^|[\s;{,])(animation(?:-name)?\s*:\s*)([A-Za-z0-9_-]+)/g;
const ANIM_IGNORE = new Set(['none', 'inherit', 'initial', 'unset', 'revert']);

/** The selectors of a selector list (a comma inside `:is(…)` stays inline). */
function splitSelectors(list) {
  const parts = [];
  let depth = 0;
  let quote = null;
  let start = 0;
  for (let i = 0; i < list.length; i++) {
    const c = list[i];
    if (quote) {
      if (c === '\\') i++;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'") quote = c;
    else if (c === '(' || c === '[') depth++;
    else if (c === ')' || c === ']') depth = Math.max(depth - 1, 0);
    else if (c === ',' && depth === 0) {
      parts.push(list.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(list.slice(start));
  return parts.map((s) => s.trim()).filter(Boolean);
}

/** Trades every class name for its prefixed form, in CSS and in markup. Ids
    stay as written: every copy of a demo in one page shares them. */
function classRenamer(style) {
  const prefix = FAMILY_PREFIX[style] + '-';
  const cache = new Map();
  const map = (name) => {
    let hit = cache.get(name);
    if (hit === undefined) {
      hit = APP_CLASSES.test(name) || isTailwind(name) || name.startsWith(prefix) ? name : prefix + name;
      cache.set(name, hit);
    }
    return hit;
  };
  /** Every class a selector names gets the family's prefix (the app's and
      Tailwind's names stay): the text that opens a rule is a selector list,
      so the whole piece is renamed there. A selector re-keyed to the stage
      by the source (`.stage .x`) keeps its `.stage` key. `[class="…"]`
      attribute values are renamed as lists too. */
  const inCss = (css) =>
    renameInSelector(css, map).replace(
      /(\[\s*class(~?\*?[$^|]?)=\s*)(["'])([^"']*)\3/g,
      (_, head, op, q, value) => head + q + value.split(/\s+/).filter(Boolean).map(map).join(' ') + q,
    );
  const inHtml = (html) => html.replace(/(\sclass\s*=\s*)(["'])(.*?)\2/g, (_, head, q, value) =>
    head + q + value.split(/\s+/).filter(Boolean).map(map).join(' ') + q,
  );
  /** The same rename over a demo's `init` source: selectors in its queries
      (`'.d19-item'`, `'#d19 .is-on'`) and class names it writes into markup
      (`classList.add('is-drag')`, ``className = 'd05-spark'``) name the
      demo's prefixed markup. Ids stay: every copy of a demo shares them. */
  const inInit = (src) =>
    src
      .replace(/(querySelector(?:All)?\(\s*)(['"])([^'"]*)\2/g, (_, head, q, sel) => head + q + renameInSelector(sel, map) + q)
      .replace(/(classList\.(?:add|remove|toggle|contains)\(\s*)(['"])([^'"]*)\2/g, (_, head, q, list) =>
        head + q + list.split(/\s+/).filter(Boolean).map(map).join(' ') + q,
      )
      .replace(/(\.className\s*=\s*)(['"])([^'"]*)\2/g, (_, head, q, list) =>
        head + q + list.split(/\s+/).filter(Boolean).map(map).join(' ') + q,
      );
  return { map, inCss, inHtml, inInit, renameSelector: (sel) => renameInSelector(sel, map) };
}

/** Prefixes every class a selector names — the stage's own key
    (`.stage.style-<f>`) and the app's classes excepted. */
function renameInSelector(selector, map) {
  return selector
    .split('.stage')
    .map((part) => part.replace(/(?<!&)\.([A-Za-z_][\w-]*)/g, (_, c) => '.' + map(c)))
    .join('.stage');
}

/** `@keyframes` names, and the `animation:` references to them. */
function animator(style) {
  const prefix = FAMILY_PREFIX[style] + '-';
  const names = new Map();
  const name = (n) => {
    if (!names.has(n)) names.set(n, prefix + n);
    return names.get(n);
  };
  const rename = (text, pattern = ANIM_NAME) =>
    text.replace(pattern, (all, head, prop, n) => (ANIM_IGNORE.has(n) || !names.has(n) ? all : head + prop + names.get(n)));
  const inCss = (css) => {
    for (const m of css.matchAll(/@keyframes\s+([A-Za-z0-9_-]+)/g)) name(m[1]);
    for (const m of css.matchAll(ANIM_NAME)) if (!ANIM_IGNORE.has(m[3])) name(m[3]);
    return rename(css.replace(/@keyframes\s+([A-Za-z0-9_-]+)/g, (_, n) => `@keyframes ${names.get(n) ?? n}`));
  };
  // markup and `init` source name animations too (inline styles, `.style.animation`)
  const inText = (text) => rename(text);
  return { inCss, inText };
}

/** Keys one selector to the family's stage. `:scope` names the host itself
    (its padding is stage space), and `&` a nested rule's parent: both stay. */
function scopeSelector(sel, style) {
  if (!sel || sel.startsWith('@')) return sel;
  if (sel.startsWith(':scope') || sel.startsWith('&')) return sel;
  // a sheet that already keys a selector to its stage is taken as written
  if (sel.startsWith('.stage') || /[,>+~]\s*\.stage\b/.test(sel)) return sel;
  return `.stage.style-${style} :where(${sel})`;
}

/** A family's source, made its own. `cssOf` / `htmlOf` / `initOf` rewrite a
    single demo's original against the names the family's sheet defines. */
function isolateFamily(style) {
  const anim = animator(style);
  // a family's own @property / @counter-style names (a duplicate is dropped)
  const props = new Map();
  const propName = (n) => {
    if (!props.has(n)) props.set(n, `--${FAMILY_PREFIX[style]}-${n.replace(/^--/, '')}`);
    return props.get(n);
  };
  const propText = (text) => text.replace(/(?<![\w-])(--[\w-]+)/g, (_, n) => props.get(n) ?? n);

  /* Scoping: the text that opens each rule (its selector list) gets the
     family's stage in front; at-rule preludes, declarations and comments are
     passed through untouched. Comments are cut out of a selector list before
     it is split, so their commas never split one. */
  const scopeRules = (text) => {
    const scope = (list) => {
      // comments are taken out first (they may carry `.stage`, commas or a
      // stray `:where(`), then each selector of the list gets the stage key.
      // A keyframe step (`from`, `to`, `40%`) is not a selector.
      const bare = list.replace(/\/[/*][\s\S]*?(?:\*\/|$)/g, ' ').trim();
      if (!bare || /^(from|to|[\d.]+%)(\s*,\s*(from|to|[\d.]+%))*$/.test(bare)) return list;
      return splitSelectors(bare)
        .map((sel) => scopeSelector(sel, style))
        .join(', ');
    };
    const prelude = (buf) => {
      if (!buf.trim() || buf.trim().startsWith('@')) return buf;
      const close = buf.lastIndexOf('}');
      const head = close < 0 ? '' : buf.slice(0, close + 1);
      const rest = close < 0 ? buf : buf.slice(close + 1);
      const at = rest.search(/(^|[\s}])@[a-zA-Z-]/);
      if (at < 0) return head + scope(rest);
      const open = rest.indexOf('{', at);
      return head + rest.slice(0, at + 1) + scope(rest.slice(at + 1, open + 1)) + rest.slice(open + 1);
    };
    let out = '';
    let buf = '';
    let quote = null;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quote) {
        buf += c;
        if (c === '\\') buf += text[++i] ?? '';
        else if (c === quote) quote = null;
        continue;
      }
      if (c === '"' || c === "'") quote = c;
      if (c === '{') {
        out += prelude(buf) + '{';
        buf = '';
      } else if (c === '}') {
        out += buf + '}';
        buf = '';
      } else {
        buf += c;
      }
    }
    return out + buf;
  };

  /** A single demo's sheet: its classes, animations and properties renamed;
      the scoping pass then keys every rule to the family's stage. No check
      on the rule text here: `extract-demos` folds comments into it, and a
      rule may sit inside one. */
  const cssOf = (page) => {
    let body = classRenamer(style).inCss(page.replace(/:root\b/g, `.stage.style-${style}`));
    body = anim.inCss(body);
    body = body.replace(/@(property|counter-style)\s+(--[\w-]+)/g, (_, at, n) => `@${at} ${propName(n)}`);
    return propText(scopeRules(body));
  };

  const htmlOf = (page) => propText(anim.inText(classRenamer(style).inHtml(page)));
  const initOf = (page) => propText(anim.inText(classRenamer(style).inInit(page)));

  return { cssOf, htmlOf, initOf };
}

// One stylesheet per family: the demos' own sheets are consecutive slices of
// it, so the sheet the runtime injects is exactly the union of them.
const FAMILY = Object.fromEntries(
  Object.keys(FAMILY_PREFIX).map((style) => {
    return [style, isolateFamily(style)];
  }),
);

for (const d of out) {
  d.cssSrc = FAMILY[d.style].cssOf(d.cssSrc);
  d.css = FAMILY[d.style].cssOf(d.css);
  d.html = FAMILY[d.style].htmlOf(d.html);
  d.init = FAMILY[d.style].initOf(d.init);
}

for (const style of Object.keys(FAMILY_PREFIX)) {
  const sheet = out
    .filter((x) => x.style === style)
    .map((x) => x.css)
    .join('\n');
  for (const d of out) if (d.style === style) d.sheet = sheet;
}

/** A family's whole stylesheet (see isolateFamily). */
function familySheet(style) {
  return out
    .filter((x) => x.style === style)
    .map((x) => x.css)
    .join('\n');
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

export const DEMOS: DemoMeta[] = ${JSON.stringify(list.map(({ html: _html, css: _css, cssSrc: _cssSrc, init: _init, sheet: _sheet, ...meta }) => meta), null, 2)};

export const SECTIONS: DemoSection[] = ${JSON.stringify(secs, null, 2)};

export const DEMO_BY_SLUG: Record<string, DemoMeta> = Object.fromEntries(DEMOS.map((d) => [d.slug, d]));
`;
  fs.writeFileSync(path, ts);

  // Payload: the only heavy part, bundled as its own chunk per family.
  // `css` is the demo's slice of the family sheet (snapshots), `cssSrc` its
  // own original rules as written (the CSS tab), `init` the demo's own JS.
  const payload = Object.fromEntries(list.map((d) => [d.slug, { html: d.html, css: d.css, cssSrc: d.cssSrc, init: d.init }]));
  const payloadTs = `// AUTO-GENERATED payload (markup, CSS, init). Do not edit by hand. Run: pnpm data
/* eslint-disable */
import type { DemoPayload } from './${path.split('/').pop().replace('.ts', '')}';

export const PAYLOAD_BY_SLUG: Record<string, DemoPayload> = ${JSON.stringify(payload, null, 2)};
`;
  fs.writeFileSync(path.replace('.generated.ts', '.payload.ts'), payloadTs);

  // The family's whole stylesheet (isolated: prefixed classes and animations,
  // keyed to `.stage.style-<f>`) in a chunk of its own: it is small and needed
  // before every demo of the family, so the runtime injects it while the
  // large payload chunk is still loading.
  const sheetTs = `// AUTO-GENERATED stylesheet. Do not edit by hand. Run: pnpm data
/* eslint-disable */
/** The family's own stylesheet: scoped to \`.stage.style-${style}\`, with its
    class and animation names prefixed so no other family can reach them. */
const SHEET: string = ${JSON.stringify(familySheet(style))};
export default SHEET;
`;
  fs.writeFileSync(path.replace('.generated.ts', '.sheet.ts'), sheetTs);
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
