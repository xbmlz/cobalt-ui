# Cobalt UI

参考飞书 Universe Design 规范实现的 Vue 3 组件库，包含基础组件、Pro 业务组件和设计 Token。视觉规范与设计依据放在仓库根目录 `design/`。

## 特性

- 基于 Vue `3.6.0-rc.20`，支持 Vapor Interop
- 基础组件 `@cobalt-ui/vue` 与 Pro 业务组件 `@cobalt-ui/pro`
- 设计 Token 独立发布为 `@cobalt-ui/tokens`
- 文档站、示例与视觉回归基线完整配套

## 本地开发

```bash
pnpm install
pnpm dev
pnpm docs:dev
```

`pnpm docs:dev` 启动 VitePress 文档站，默认地址为 http://localhost:5173/。

## 安装

```bash
pnpm add @cobalt-ui/vue@beta @cobalt-ui/pro@beta @cobalt-ui/tokens@beta
```

```ts
import '@cobalt-ui/tokens'
import '@cobalt-ui/vue/style.css'
import '@cobalt-ui/pro/style.css'
```

Vue 当前固定在 `3.6.0-rc.20`。当前 beta 包用于验证，正式依赖建议等 Vue `3.6.0` 稳定后再接入。

## 仓库结构

- `packages/vue` — 基础组件库
- `packages/pro` — Pro 业务组件
- `packages/tokens` — 设计 Token
- `docs` — VitePress 文档站
- `playground` — Vite Playground
- `design` — 设计规范与派生说明
- `tests/visual` — Playwright 视觉回归

## 质量检查

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm docs:build
pnpm test:visual
```

## License

MIT
