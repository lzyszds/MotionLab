# MotionLab — AI 协作指南

> **语言要求**：所有思考/推理过程与对外回复、注释说明**必须始终使用中文**。

MotionLab 是一个 UI 微动效库与 AI 导出工作台（React 19 + TypeScript + Vite 8 + Tailwind CSS v4）。
这里记录了项目真实架构与修改边界；**动手改代码前请先阅读本文件**。

---

## 常用命令

```bash
pnpm dev        # 启动开发服务器（固定端口 5178）
pnpm check      # 类型检查 + lint（tsc -b && oxlint）—— 每次修改后必跑
pnpm build      # tsc -b && vite build
pnpm data       # 从 references/ 与 scripts/ice/ 重新抽取并生成 src/data/*.generated.ts & *.payload.ts
```

---

## 核心架构：双层模型（切勿混淆）

### 1. 数据层：源头 → 生成脚本 → 静态元数据 + 懒加载 Payload

项目包含 **6 个独立设计家族**（见 `src/data/styles.ts`）：
`studio` · `macaron` · `ice` · `neu` · `geo` · `comic`

数据链路如下（**不要手改生成产物**）：
1. **源头**：`references/*.html` 与 `scripts/ice/*.json`
2. **抽取与生成**：`scripts/extract-demos.mjs` → `scripts/demos.json` → `scripts/gen-demo.mjs`
3. **产物**（每套家族一对文件，由 `pnpm data` 覆盖生成）：
   - `src/data/<family>.generated.ts`（`studio` 为 `demos.generated.ts`）：仅含轻量元数据 `DemoMeta` / `DemoSection`
   - `src/data/<family>.payload.ts`：含实际 `html` / `css` / `init` 源码，按家族分包懒加载
4. **统一入口**：`src/data/index.ts`。UI 代码**只能从 `src/data`（即 `index.ts`）导入**，不要直接导入单个 `*.generated.ts`。

### 2. 运行时：React 宿主壳 + 原生 DOM 沙盒

动效**不是**普通的 React 组件，而是通过原生 DOM 运行时挂载：
- **React 宿主壳**：`src/views/LibraryView.tsx`、`src/components/MotionCard.tsx`、`src/components/ListPreview.tsx`、`src/components/DetailModal.tsx`、`src/views/StudioView.tsx`
- **原生运行时**（`src/lib/runtime.ts`）：
  1. `loadPayload(meta)` 按家族动态 `import()` 对应 `*.payload.ts`
  2. `injectDemoCss(payload)` 将该 demo 的 CSS 写入 `<head>` 中的 `<style data-motion-css="<slug>">`（按 `slug` 去重）
  3. `compile(payload)` 用 `new Function('toast', ...)` 编译原始 `init(root)` 函数并桥接全局 `toast()`
  4. 将 `payload.html` 挂载到舞台容器后执行 `init(root)`

### 关键不变量（踩坑重灾区）

1. **CSS 作用域隔离**：demo 的 CSS 依赖 `.stage.style-<family>` 或生成器自带作用域。**不要**在 `runtime.ts` 中对 `payload.css` 做粗暴的字符串正则替换（容易误伤注释或破坏整段样式表）。应用自身样式在 `src/app.css`、`src/index.css` 和 `src/preview-policies.css`。
2. **Payload 与 DOM 必须同源对齐**：`init(root)` 必须运行在渲染了同一份 `MountedPayload` 的 DOM 上，避免异步加载竞态下把新/旧 `init` 跑在错位的 DOM 上。
3. **缩略图快照系统**：列表模式和胶片缩略图使用浏览器离屏渲染的 SVG 快照（`src/lib/listShot.ts`、`src/lib/filmShot.ts`、`src/components/SplitThumb.tsx`），依赖页面已注入的 demo CSS 与字体就绪，不要把它当成普通静态图片组件重写。
4. **Ice 家族大舞台策略**：`ice` 在分栏大舞台下的放宽/抬升策略由 `src/components/preview/icePolicies.ts`（`ICE_WIDEN` / `ICE_LIFT`）和 `src/preview-policies.css` 共同控制。
5. **Tailwind v4 配置**：仅用于兼容 demo HTML 片段中的工具类；`src/index.css` 关闭了 preflight，避免污染宿主设计 token。

---

## 修改导航（改什么需求找哪里）

| 需求类型 | 应该改哪里 | 注意事项 |
| --- | --- | --- |
| 修改某个动效本身的 HTML / CSS / JS | `references/*.html` 或 `scripts/ice/*.json` | 改完运行 `pnpm data`，不要只改 `*.payload.ts` |
| 修改卡片/列表/分栏/筛选/视图布局 | `src/views/LibraryView.tsx`、`src/components/MotionCard.tsx`、`ListPreview.tsx`、`SplitThumb.tsx` | 注意网格邻近加载与挂载生命周期 |
| 修改动效挂载、CSS 注入、`init` 执行 | `src/lib/runtime.ts` | 保持 `MountedPayload` 与 root 对齐 |
| 修改导出格式（MD / Skill / MCP / HTML / ZIP） | `src/lib/exporters.ts`、`src/views/StudioView.tsx` | 通过 `ensureDemo()` 获取完整 `Demo` |
| 修改设计家族元数据/文案 | `src/data/styles.ts`、`scripts/gen-demo.mjs` | 改了 `gen-demo.mjs` 需运行 `pnpm data` |

---

## 提交前检查

- 运行 `pnpm check` 确保 `tsc -b` 和 `oxlint` 均无报错或警告。
- 如修改了构建相关或打包拆分逻辑，补跑 `pnpm build` 验证。
