飞书 Universe Design 的 Vue Vapor 组件库架子。视觉规范在 `design/`。

```bash
pnpm install
pnpm dev
pnpm docs:dev
```

`pnpm docs:dev` starts the Nuxt-based component documentation site; the default address is http://localhost:3000/.

## 安装

```bash
pnpm add @universe-ui/vue@beta @universe-ui/pro@beta @universe-ui/tokens@beta
```

```ts
import '@universe-ui/tokens'
import '@universe-ui/vue/style.css'
import '@universe-ui/pro/style.css'
```

Vue 钉在 `3.6.0-rc.14`。当前 beta 包用于验证，正式依赖建议等 `3.6.0` 稳定后再接入。
