# MotionLab · UI 微动效 AI 交换台

把一套手工打磨的 UI 微动效库，做成**可以直接喂给 AI** 的格式：浏览 / 体验 / 选中 / 导出为 Markdown、Claude Skill、MCP 服务端，或一个可独立运行的单文件预览。

> 6 大设计家族（Studio / 马卡龙毛玻璃 / 冰蓝瑞士玻璃 / 陶瓷拟物 / 撞色几何 / 波普漫画）· 为 Claude Code、Codex、Cursor 与任意智能体而设计。

---

## 它是什么

- **动效库**：覆盖 6 个独立设计家族的真实可交互微交互（`studio` 黑白高定 · `macaron` 马卡龙毛玻璃 · `ice` 冰蓝瑞士玻璃 · `neu` 陶瓷拟物 · `geo` 撞色几何 · `comic` 波普漫画）。支持网格、列表与分栏大舞台预览，点击直接交互，每张卡片可单独切明 / 暗舞台、重播。
- **导出 Studio**：把任意组合的动效打包成 AI 可消费的产物——
  - **Markdown**：组合参考卡（HTML + CSS + JS + 可直接粘贴的 Prompt）
  - **Skill**：Anthropic Agent Skill 格式（`SKILL.md` + `references/` + 渐进式披露）
  - **MCP**：零依赖 MCP 服务端（stdio JSON-RPC）+ 客户端注册配置
  - **HTML**：可双击打开的单文件预览
  - **ZIP**：以上全部一次性打包成可直接安装的工程
- **详情弹窗**：单个动效的分视图（结构 / Prompt / CSS / JS / Markdown），一键复制。

## 快速开始

```bash
pnpm install
pnpm dev        # http://localhost:5178
pnpm check      # 类型检查 + lint
pnpm build      # 生产构建到 dist/
pnpm preview    # 预览构建产物（同样在 5178）
pnpm data       # 手动重跑动效提取管线
```

## 导出物怎么用

### 1. Markdown —— 丢给任何 AI

复制或下载 `*.md`，粘贴进对话即可得到：「用这套曲线和 token 实现这个动效」。每个动效都带统一的设计系统约束（缓动曲线、时长、只动 transform/opacity、reduced-motion 降级、键盘可达）。

### 2. Claude Skill —— 安装到 `~/.claude/skills/`

ZIP 里的目录结构：

```
my-motion-pack/
├── SKILL.md                    # frontmatter + 何时使用 + 设计系统 + 目录
├── references/
│   ├── v1-01-ai-thought-pill.md
│   └── ...
├── mcp/
│   ├── motionlab-motion-server.mjs
│   └── mcp-config.json
├── COLLECTION.md
├── my-motion-pack-preview.html
└── README.md
```

```bash
unzip my-motion-pack.zip -d ~/.claude/skills/
```

之后 Claude 会在需要做微交互时自动读取对应参考卡。

### 3. MCP 服务端 —— 让智能体按需查询动效库

```bash
node my-motion-pack/mcp/motionlab-motion-server.mjs
```

把 `mcp/mcp-config.json` 合并进客户端配置（Claude Desktop / Claude Code / Cursor）：

```json
{
  "mcpServers": {
    "motionlab-motion": {
      "command": "node",
      "args": ["/绝对路径/motionlab-motion-server.mjs"]
    }
  }
}
```

暴露的工具：

| 工具 | 作用 |
| --- | --- |
| `list_motions(category?, query?)` | 列出动效，按分类 / 关键词过滤 |
| `get_motion(slug, format)` | 取回单个动效（`md` / `html` / `css` / `js`） |
| `compose_motions(slugs[], goal)` | 组合多个动效成统一 Prompt |

## 设计系统

所有动效共享一套单色高定语言：

```css
:root {
  --ease: cubic-bezier(0.16, 1, 0.3, 1);      /* 位移 / 出场 */
  --spring: cubic-bezier(0.34, 1.56, 0.64, 1); /* 弹性确认，带过冲 */

  --bg: #0d0d0f; --fg: #f4f4f5; --surface: #1b1b1f;
  --muted: #71717a; --border: rgba(255,255,255,.10);
}
.stage.is-light {
  --bg: #f4f4f5; --fg: #141518; --surface: #e4e4e7;
  --border: rgba(15,20,34,.12);
}
```

规则：单色变量不硬编码、只动 transform/opacity、尊重 `prefers-reduced-motion`、键盘可达。

## 项目结构

```
src/
├── data/
│   ├── index.ts              # 统一数据出口（合并 6 个设计家族）
│   ├── styles.ts             # 6 个设计家族注册表
│   ├── *.generated.ts        # 静态元数据（按家族生成）
│   └── *.payload.ts          # 懒加载源码（HTML / CSS / init）
├── lib/
│   ├── runtime.ts            # 按需加载 payload、注入 CSS 并用 new Function 执行 init(root)
│   ├── exporters.ts          # Markdown / Skill / MCP / HTML 生成器
│   ├── filmShot.ts           # 分栏舞台快照（SVG）
│   ├── listShot.ts           # 列表缩略图离屏快照（SVG）
│   └── clipboard.ts          # 复制 & 下载
├── components/               # MotionCard / ListPreview / SplitThumb / DetailModal / Sidebar / preview/icePolicies
├── views/                    # LibraryView / StudioView
└── App.tsx                   # 路由状态（库 / Studio）+ 选择 + 主题
scripts/
├── extract-demos.mjs         # 从 references/ 与 scripts/ice/ 抽取原始动效
├── gen-demo.mjs              # 生成 *.generated.ts 与 *.payload.ts
└── ice/*.json                # ice / neu / geo / comic 家族数据源
references/                   # studio / macaron 原始 HTML 数据源
```

### 数据是怎么来的

`*.generated.ts` 和 `*.payload.ts` 都不是手写的。`scripts/extract-demos.mjs` 解析 `references/` 下的原始 HTML 与 `scripts/ice/` 下的结构化 JSON，切出每个动效自己的 CSS、HTML 片段与 `init(root)` 源码；`scripts/gen-demo.mjs` 再按 6 个设计家族分别生成轻量的静态元数据（`*.generated.ts`）和按需懒加载的源码块（`*.payload.ts`）。

```bash
node scripts/extract-demos.mjs        # → scripts/demos.json
node scripts/gen-demo.mjs             # → src/data/*.generated.ts & *.payload.ts
```

运行时（`src/lib/runtime.ts`）按家族懒加载对应 `*.payload.ts`，把每段原始 `init(root)` 源码用 `new Function` 编译后桥接全局 `toast()` 执行，并把对应 CSS 按 `slug` 去重注入 `<head>`。demo 的 HTML 片段用到 Tailwind 工具类，因此项目内置 **Tailwind CSS v4**（编译期生成，无 CDN、关闭 preflight 以免覆盖应用自身设计系统）。

## 技术栈

React 19 · TypeScript · Vite 8 · Tailwind CSS v4（仅工具类）· 原生 CSS 设计 token · 原生 `<dialog>` · Async Clipboard。导出物本身也不依赖构建工具。

## 许可

动效实现来源于用户提供的 ScreenBench 参考文件；本项目的抽取、数据建模、界面与导出器为本仓库原创。
