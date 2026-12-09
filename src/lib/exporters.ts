import type { Demo } from '../data/demos.generated.ts';
import { styleLabel } from '../data';

/* =========================================================================
   Shared motion design system — the "prompt contract" every export uses.
   The new Pro/Curated set keys its stage off `--s-*` tokens.
   ========================================================================= */

export const DESIGN_SYSTEM = {
  ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  snap: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  tokens: `.stage {
  /* motion curves */
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --snappy: cubic-bezier(0.2, 0.8, 0.2, 1);

  /* dark stage tokens */
  --s-bg: #0c0c0e;
  --s-surface: #17171b;
  --s-surface-2: #222228;
  --s-fg: #f4f4f5;
  --s-inv: #0c0c0e;
  --s-muted: #8a8a95;
  --s-border: rgba(255, 255, 255, 0.10);
  --s-border-strong: rgba(255, 255, 255, 0.22);
  --s-glow: rgba(255, 255, 255, 0.06);
  /* shadows as rgb triplet: box-shadow: 0 16px 30px -12px rgba(var(--s-shadow), .65) */
  --s-shadow: 0, 0, 0;

  /* semantic, one per meaning — never a decorative palette */
  --s-ok: #34d399;
  --s-danger: #f87171;
  --s-warn: #fbbf24;
  --s-info: #60a5fa;
}

/* light stage override */
.stage.is-light {
  --s-bg: #f3f4f6;
  --s-surface: #ffffff;
  --s-surface-2: #e5e7eb;
  --s-fg: #111215;
  --s-inv: #ffffff;
  --s-muted: #6b7280;
  --s-border: rgba(15, 20, 34, 0.10);
  --s-border-strong: rgba(15, 20, 34, 0.24);
  --s-glow: rgba(15, 20, 34, 0.05);
  --s-shadow: 15, 20, 34;
  --s-ok: #059669;
  --s-danger: #dc2626;
  --s-warn: #d97706;
  --s-info: #2563eb;
}`,
  rules: [
    '用 --s-* 变量（--s-bg / --s-fg / --s-surface / --s-border 等）取色，不硬编码；组件在明/暗两套 stage 都要成立。',
    '阴影用 rgba(var(--s-shadow), .5) 形式写，别写 rgba(0,0,0,…)；状态色只从 --s-ok / --s-danger / --s-warn / --s-info 取，不引 Tailwind 调色板或写死色值。',
    '曲线：--ease 用于位移与出场；--spring 用于带过冲的弹性确认；--snappy 用于干脆的位移落点。',
    '弹簧位移用 transform + opacity，退场常配 filter: blur() 制造景深，不要在循环里改 width/top/left。',
    '时长：微交互 180–320ms，状态变形 380–520ms；弹簧用 --spring 而非线性过渡。',
    '尊重 prefers-reduced-motion：关闭位移与循环，保留最终状态。',
    '交互必须可键盘触发（button / tabindex + Enter / Space），hover 是增强而不是唯一入口。',
  ],
};

/* Every family's stage carries its `style-<family>` key (the sheets are keyed
   to it); the studio family has always painted on the bare `.stage` token set,
   which the export's CSS already provides for it. */
function stageHtml(demo: Demo, theme: 'dark' | 'light'): string {
  const marker = demo.style === 'studio' ? '' : ` style-${demo.style}`;
  return `<div class="stage${marker}${theme === 'light' ? ' is-light' : ''}" data-motion="${demo.slug}">
  ${demo.html}
</div>`;
}

const TRIGGERS = '按钮点击 / 拖拽 / 悬停等交互触发，状态通过 class 与 data 属性切换。';

/* =========================================================================
   Markdown — single demo reference card
   ========================================================================= */

export function demoToMarkdown(demo: Demo, lang: 'zh' | 'en' = 'zh'): string {
  const tags = demo.tags.map((t) => `\`${t}\``).join(' · ');
  const title = lang === 'zh' ? demo.cn : demo.name;
  return `# ${demo.name} · ${demo.cn}

> MotionLab \`${demo.slug}\` · ${demo.sectionLabel} · ${demo.packLabel}

${demo.cn}。${TRIGGERS}

- **分类**：${demo.sectionLabel}（${demo.packLabel}）
- **动效类型**：${demo.type}
- **特征标签**：${tags}

## 设计意图

${demo.cn} 采用「${demo.sectionLabel}」语境下的微交互语言，核心曲线 \`${DESIGN_SYSTEM.ease}\`（位移/出场）与 \`${DESIGN_SYSTEM.spring}\`（弹性确认）保证与全站动效系统统一手感。

## 结构 (HTML)

\`\`\`html
${stageHtml(demo, 'dark')}
\`\`\`

## 样式 (CSS)

\`\`\`css
${DESIGN_SYSTEM.tokens}

${demo.css}
\`\`\`

> 该组件属于「${styleLabel(demo.style)}」设计家族。它的每个选择器都限定在 \`.stage.style-${demo.style}\` 之内，类名与动画名都带 ${demo.style} 家族前缀，因此与其他家族的组件放在同一页面也不会互相覆盖。

## 行为 (JS)

\`\`\`js
// 接收 stage 根元素，内部用 querySelector 绑交互
${demo.init}
\`\`\`

## 可直接粘贴给 AI 的 Prompt

\`\`\`text
使用 HTML + CSS + Vanilla JS（或 React）实现微交互动效「${demo.name} (${title})」。${TRIGGERS}
约束：
${DESIGN_SYSTEM.rules.map((r) => '- ' + r).join('\n')}
- DOM 结构参考：${demo.html}
输出：完整可独立运行的单文件，并说明每个交互触发点。
\`\`\`
`;
}

/* =========================================================================
   Markdown — multi-select "mood board" prompt
   ========================================================================= */

export function collectionToMarkdown(demos: Demo[], opts: { title?: string; goal?: string } = {}): string {
  const title = opts.title || 'Custom Motion Collection';
  const cats = [...new Set(demos.map((d) => d.sectionLabel))];
  return `# ${title}

> 由 MotionLab 生成 · ${demos.length} 个微动效 · ${new Date().toISOString().slice(0, 10)}
${opts.goal ? `\n**组合目标**：${opts.goal}\n` : ''}
## 组合说明

本集合从以下分类中精选：${cats.map((c) => `「${c}」`).join(' ')}。它们共享同一套动效设计系统，适合在同一产品中组合使用，形成一致的交互语气。

### 动效设计系统（全局约束）

${DESIGN_SYSTEM.rules.map((r) => '- ' + r).join('\n')}

\`\`\`css
${DESIGN_SYSTEM.tokens}
\`\`\`

## 动效清单

| # | 名称 | 分类 | 类型 | Slug |
|---|------|------|------|------|
${demos.map((d, i) => `| ${i + 1} | ${d.name} / ${d.cn} | ${d.sectionLabel} | ${d.type} | \`${d.slug}\` |`).join('\n')}

${demos
  .map(
    (d, i) => `
---

### ${i + 1}. ${d.name} · ${d.cn}

${d.cn}。${TRIGGERS}

\`\`\`html
${stageHtml(d, 'dark')}
\`\`\`

\`\`\`css
${d.css}
\`\`\`

\`\`\`js
${d.init}
\`\`\`
`,
  )
  .join('\n')}

## 统一实现 Prompt

\`\`\`text
我在构建一个产品界面，需要实现以下 ${demos.length} 个微动效，并保持统一的动效语言与交互手感：

${demos.map((d, i) => `${i + 1}. ${d.name}（${d.cn}）— ${d.sectionLabel}`).join('\n')}

请：
1. 提取它们共用的设计 token（--s-* 颜色变量、缓动曲线、时长）。
2. 用 React + CSS（或指定框架）分别封装为组件，命名与 slug 对应：${demos.map((d) => d.slug).join(', ')}。
3. 保证明/暗两套主题下都成立，并在 prefers-reduced-motion 下降级。
4. 每个组件都保留键盘可达的触发方式。
\`\`\`
`;
}

/* =========================================================================
   SKILL.md — Claude / agent Skill format (frontmatter + progressive disclosure)
   ========================================================================= */

export function demosToSkill(demos: Demo[], opts: { name?: string; description?: string } = {}): string {
  const name = opts.name || 'motionlab-motion-pack';
  const description =
    opts.description ||
    `高定 UI 微动效参考：${demos.length} 个可直接复用的 HTML/CSS/JS 动效。当需要为界面添加微交互（按钮反馈、加载、AI 流式状态、物理手感、卡片过渡等）时使用，内含统一的设计 token、缓动曲线与可复制实现。`;
  const cats = [...new Set(demos.map((d) => d.sectionLabel))];

  return `---
name: ${name}
description: ${description}
---

# MotionLab Motion Pack

本 Skill 收录 ${demos.length} 个微动效，覆盖分类：${cats.join(' / ')}。

## 何时使用

当用户需要：
- 为按钮、切换、表单添加**触感反馈**；
- 表达 **AI 流式输出 / 推理 / 生成状态**；
- 设计**加载、进度、扫描**过程；
- 做**物理拟真**的拖拽、弹簧、惯性、拨盘；
- 给卡片、列表、导航加入**空间过渡**。

## 动效设计系统（先读这一节，所有实现都遵循它）

${DESIGN_SYSTEM.rules.map((r) => '- ' + r).join('\n')}

\`\`\`css
${DESIGN_SYSTEM.tokens}
\`\`\`

## 参考库（目录）

${demos.map((d) => `- [${d.name} · ${d.cn}](./references/${d.slug}.md) — ${d.sectionLabel} · ${d.tags.slice(0, 3).join(', ')}`).join('\n')}

## 工作流

1. 根据需求从上面的目录选择 1–3 个候选动效，读取对应 \`references/<slug>.md\`。
2. 复用其 CSS 变量与结构，而不是另起一套曲线和色板。
3. 按目标框架（原生 / React / Vue）做最小改造，保留触发点与降级逻辑。
4. 在 \`prefers-reduced-motion\` 下禁用循环，保留最终状态。

## 输出要求

- 给出可直接运行的组件代码与触发说明；
- 指出所用到的 token 与曲线；
- 若组合了多个动效，说明它们节奏上的主次关系。
`;
}

/* =========================================================================
   MCP — config JSON + server implementation (Node, stdio)
   ========================================================================= */

export function demosToMcpConfig(demos: Demo[]): string {
  return JSON.stringify(
    {
      mcpServers: {
        'motionlab-motion': {
          command: 'node',
          args: ['/absolute/path/to/motionlab-motion-server.mjs'],
          env: { MOTIONLAB_PACK: demos.map((d) => d.slug).join(',') },
        },
      },
    },
    null,
    2,
  );
}

export function demosToMcpServer(demos: Demo[]): string {
  const catalog = demos.map((d) => ({
    slug: d.slug,
    name: `${d.name} (${d.cn})`,
    category: d.sectionLabel,
    type: d.type,
    tags: d.tags,
  }));
  const files: Record<string, { html: string; css: string; js: string; markdown: string }> = {};
  for (const d of demos) {
    files[d.slug] = { html: d.html, css: d.css, js: d.init, markdown: demoToMarkdown(d) };
  }

  return `#!/usr/bin/env node
/**
 * MotionLab MCP server (stdio). Zero-dependency JSON-RPC implementation.
 *
 * Tools:
 *   list_motions(category?, query?)  → 列出可用动效
 *   get_motion(slug, format="md")    → 取回单个动效（md | html | css | js）
 *   compose_motions(slugs[], goal)   → 组合多个动效成统一 Prompt
 */
const CATALOG = ${JSON.stringify(catalog, null, 2)};
const FILES = ${JSON.stringify(files, null, 2)};
const DESIGN_SYSTEM = ${JSON.stringify(DESIGN_SYSTEM, null, 2)};


const TOOLS = [
  {
    name: 'list_motions',
    description: '列出 MotionLab 中的微动效。可按分类过滤或用关键词搜索。',
    inputSchema: {
      type: 'object',
      properties: {
        category: { type: 'string', description: '分类名，如 操作与反馈 / 物理控制 / AI 与状态' },
        query: { type: 'string', description: '关键词，匹配名称、标签或意图' },
      },
    },
  },
  {
    name: 'get_motion',
    description: '按 slug 取回一个动效的完整实现与说明。',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string', description: '动效 slug' },
        format: { type: 'string', enum: ['md', 'html', 'css', 'js'], description: '返回格式，默认 md' },
      },
      required: ['slug'],
    },
  },
  {
    name: 'compose_motions',
    description: '把多个动效组合为一份带统一设计系统的实现 Prompt。',
    inputSchema: {
      type: 'object',
      properties: {
        slugs: { type: 'array', items: { type: 'string' }, description: '要组合的 slug 列表' },
        goal: { type: 'string', description: '组合目标' },
      },
      required: ['slugs'],
    },
  },
];

function listMotions(args = {}) {
  let rows = CATALOG;
  if (args.category) rows = rows.filter((m) => m.category === args.category);
  if (args.query) {
    const q = String(args.query).toLowerCase();
    rows = rows.filter((m) => (m.name + ' ' + m.category + ' ' + m.type + ' ' + m.tags.join(' ')).toLowerCase().includes(q));
  }
  if (!rows.length) return '没有匹配的动效。';
  return rows.map((m) => \`- \${m.slug} | \${m.name} | \${m.category} | tags: \${m.tags.join(', ')}\`).join('\\n');
}

function getMotion({ slug, format = 'md' }) {
  const f = FILES[slug];
  if (!f) return \`未找到 slug: \${slug}。请先调用 list_motions。\`;
  if (format === 'html') return f.html;
  if (format === 'css') return f.css;
  if (format === 'js') return f.js;
  return f.markdown;
}

function composeMotions({ slugs = [], goal = '' }) {
  const picked = slugs.map((s) => ({ file: FILES[s], meta: CATALOG.find((m) => m.slug === s) })).filter((p) => p.file);
  if (!picked.length) return '没有有效的 slug。';
  const body = picked.map((p, i) => \`### \${i + 1}. \${p.meta.name}\\n\\n\${p.file.markdown}\`).join('\\n\\n');
  return [\`# 组合动效 Prompt\${goal ? \` · \${goal}\` : ''}\`, '', '## 设计系统约束', ...DESIGN_SYSTEM.rules.map((r) => '- ' + r), '', body].join('\\n');
}

function callTool(name, args) {
  if (name === 'list_motions') return listMotions(args);
  if (name === 'get_motion') return getMotion(args || {});
  if (name === 'compose_motions') return composeMotions(args || {});
  throw new Error('Unknown tool: ' + name);
}

let buffer = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  buffer += chunk;
  let idx;
  while ((idx = buffer.indexOf('\\n')) >= 0) {
    const line = buffer.slice(0, idx).trim();
    buffer = buffer.slice(idx + 1);
    if (line) handle(JSON.parse(line));
  }
});

function reply(id, result) { process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, result }) + '\\n'); }
function replyError(id, code, message) { process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, error: { code, message } }) + '\\n'); }

function handle(msg) {
  const { id, method, params } = msg;
  try {
    if (method === 'initialize') {
      return reply(id, {
        protocolVersion: params?.protocolVersion || '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'motionlab-motion', version: '1.0.0' },
      });
    }
    if (method === 'notifications/initialized') return;
    if (method === 'tools/list') return reply(id, { tools: TOOLS });
    if (method === 'tools/call') {
      const text = callTool(params?.name, params?.arguments);
      return reply(id, { content: [{ type: 'text', text }] });
    }
    if (method === 'ping') return reply(id, {});
    replyError(id, -32601, 'Method not found: ' + method);
  } catch (err) {
    replyError(id, -32603, err.message);
  }
}
`;
}

/* =========================================================================
   Standalone single-file HTML — directly runnable
   ========================================================================= */

/* The stage every family is designed on: its palette, its canvas and the
   foundation tokens its CSS reads. Mirrors the `.stage.style-<f>` rules in
   src/index.css (the export has nobody to inherit from, so it carries them). */
const STAGE_STYLES = `.stage { font-family: var(--font-sans); }
.stage, .stage * { box-sizing: border-box; }
.stage.style-macaron {
  --s-bg: #f7f6f2; --s-surface: #fff; --s-surface-2: #e9e8e3; --s-fg: #141518; --s-inv: #fff;
  --s-muted: #767882; --s-border: rgba(20,21,24,.09); --s-border-strong: rgba(20,21,24,.18);
  --s-glow: rgba(20,21,24,.05); --s-shadow: 20,21,24;
  --p-butter: #fde68a; --p-mint: #bbf7d0; --p-blush: #fbcfe8; --p-lilac: #ddd6fe; --p-sky: #bae6fd; --p-peach: #fed7aa;
  --ink: #141518; --muted: #767882; --line: rgba(20,21,24,.08); --line-strong: rgba(20,21,24,.16);
  --flow: cubic-bezier(0.22, 1, 0.36, 1);
  background-image: radial-gradient(rgba(20,21,24,.065) 1px, transparent 1px); background-size: 16px 16px;
}
.stage.style-ice {
  --s-bg: #f4f6fa; --s-surface: #fff; --s-surface-2: #f8fafc; --s-fg: #0f172a; --s-inv: #fff;
  --s-muted: #64748b; --s-border: rgba(15,23,42,.08); --s-border-strong: rgba(15,23,42,.14);
  --s-ok: #10b981; --s-danger: #ef4444; --s-warn: #f59e0b; --s-info: #0ea5e9;
  --ink: #0f172a; --ink-2: #334155; --subtle: #94a3b8; --line: rgba(15,23,42,.08); --line-strong: rgba(15,23,42,.14);
  --ice: #38bdf8; --ice-deep: #0ea5e9; --ice-ink: #0369a1; --ice-bg: rgba(56,189,248,.12); --ice-ring: rgba(56,189,248,.24);
  --ok: #10b981; --warn: #f59e0b; --err: #ef4444; --flow: cubic-bezier(0.22, 1, 0.36, 1);
}
.stage.style-neu, .stage.style-geo, .stage.style-comic {
  --s-bg: #eaeff5; --s-surface: #f4f8fc; --s-surface-2: #e6ecf3; --s-fg: #1e293b; --s-inv: #fff;
  --s-muted: #64748b; --s-border: rgba(30,41,59,.1); --s-border-strong: rgba(30,41,59,.2);
  --s-glow: rgba(59,130,246,.08); --s-shadow: 30,41,59;
  --ink: #1e293b; --muted: #64748b; --line: rgba(30,41,59,.1); --line-strong: rgba(30,41,59,.2);
}
.stage.style-geo {
  --s-bg: #f2f1ec; --s-fg: #141418; --s-surface-2: #e8e7e0; --s-shadow: 20,20,24;
  --s-glow: rgba(255,224,71,.16); --ink: #141418; --muted: #64646e; --line: rgba(20,20,24,.08); --line-strong: rgba(20,20,24,.16);
}
.stage.style-comic {
  --s-bg: #fff3cc; --s-fg: #121212; --s-surface: #fff; --s-surface-2: #fff3cc; --s-shadow: 18,18,18;
  --s-border: rgba(18,18,18,.6); --s-border-strong: #121212; --ink: #121212; --muted: #5a5a5a;
  --line: rgba(18,18,18,.5); --line-strong: #121212;
  background-image: radial-gradient(rgba(18,18,18,.1) 1.2px, transparent 1.2px); background-size: 14px 14px;
}`;

export function demosToStandaloneHtml(demos: Demo[], title = 'MotionLab Export'): string {
  const cards = demos
    .map(
      (d) => `  <article class="mcard">
    <div class="stage mstage style-${d.style}" data-idx data-motion="${d.slug}">${d.html}</div>
    <div class="mmeta"><b>${d.name}</b><span>${d.cn}</span></div>
  </article>`,
    )
    .join('\n');

  // Each family's rules are keyed to `.stage.style-<family>` and carry the
  // family's own class and animation names (see scripts/gen-demo.mjs), so one
  // sheet per family serves every demo of it.
  const families = [...new Set(demos.map((d) => d.style))];
  const css = families.map((f) => `/* ---- family: ${f} ---- */\n${demos.find((d) => d.style === f)!.css}`).join('\n\n');
  const runners = demos
    .map(
      (d) =>
        `// ${d.name}\n(() => {\n  const el = document.querySelector('[data-motion="${d.slug}"]');\n  ${d.init.replace(/\n/g, '\n  ')}\n  init(el);\n})();`,
    )
    .join('\n\n');

  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${title}</title>
<script src="https://cdn.tailwindcss.com"></script>
<style>
${DESIGN_SYSTEM.tokens}
* { box-sizing: border-box; }
body { margin: 0; background: #09090b; color: #f4f4f5; font-family: Inter, -apple-system, sans-serif; padding: 32px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 16px; max-width: 1280px; margin: 0 auto; }
.mcard { border: 1px solid rgba(255,255,255,0.08); border-radius: 18px; overflow: hidden; background: #101013; }
/* a minimum, not a fixed height: a widget taller than the card's usual stage
   grows it rather than being cut off */
.mstage { min-height: 204px; display: grid; place-items: center; position: relative; overflow: hidden; background: var(--s-bg); color: var(--s-fg); padding: 16px; }
/* a narrow card must let the widget's grid/flex children shrink too, or their
   min-content width pushes the layout past the card */
.mstage > *, .mstage > * * { min-width: 0; max-width: 100%; }
.mmeta { display: flex; justify-content: space-between; gap: 8px; padding: 10px 14px; font-size: 12px; }
.mmeta b { color: var(--s-fg); }
.mmeta span { color: var(--s-muted); }
${STAGE_STYLES}
@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }

${css}
</style>
</head>
<body>
<div class="grid">
${cards}
</div>
<script>
function toast(msg) {
  let el = document.getElementById('mltoast');
  if (!el) { el = document.createElement('div'); el.id = 'mltoast'; el.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);padding:8px 16px;border-radius:999px;background:#f4f4f5;color:#0a0a0c;font-size:12px;font-weight:600;z-index:99'; document.body.appendChild(el); }
  el.textContent = msg; el.style.opacity = '1';
  clearTimeout(el._t); el._t = setTimeout(() => (el.style.opacity = '0'), 1600);
}

${runners}
</script>
</body>
</html>
`;
}
