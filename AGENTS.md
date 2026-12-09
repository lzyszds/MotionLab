# AGENTS.md

> **语言要求**：所有思考/推理过程与对外回复、注释说明**必须始终使用中文**。

本项目已将完整的 AI 架构说明与修改约束维护在 [CLAUDE.md](./CLAUDE.md) 中，请先完整阅读 `CLAUDE.md`。

核心速览：
1. **不要手改生成产物**：`src/data/*.generated.ts` 与 `src/data/*.payload.ts` 均由 `pnpm data`（`scripts/extract-demos.mjs` + `scripts/gen-demo.mjs`）从 `references/*.html` 和 `scripts/ice/*.json` 生成。
2. **UI 只从 `src/data/index.ts` 导入数据**，包含 6 个设计家族：`studio`、`macaron`、`ice`、`neu`、`geo`、`comic`。
3. **双层运行时**：外层是 React 宿主，内层由 `src/lib/runtime.ts` 注入 `<style data-motion-css>` 并通过 `new Function` 编译执行 `init(root)`。不要在 `runtime.ts` 用正则粗暴改写 `payload.css`。
4. **每次修改后必跑**：`pnpm check`（`tsc -b && oxlint`）。
