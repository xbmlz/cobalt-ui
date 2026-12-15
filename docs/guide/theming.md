# 主题与 Token

Universe UI 的颜色、字体、圆角和阴影都通过 CSS 变量提供。light 值在 `:root`，dark 值在 `.dark`。组件只引用语义 token，不直接写颜色。

## Token 分层

Token 源码在 `packages/tokens/src/`，通过 `@universe-ui/tokens` 导入：

| 文件 | 内容 |
| --- | --- |
| `color.css` | 基础色、语义色、标签色板、明暗主题值 |
| `font.css` | 字族、字重、桌面/移动端字号与行高 |
| `radius.css` | `xs` / `s` / `m` / `l` / `full` 圆角 |
| `shadow.css` | 五档阴影与品牌阴影，dark 下调整阴影底色 |
| `tailwind.css` | Tailwind v4 的少量别名映射 |

在颜色上分为三层，组件样式按层引用：

| 层 | 前缀示例 | 用途 |
| --- | --- | --- |
| 基础层（primitive） | `--ud-blue-4`、`--ud-tag-blue-bg`、`--ud-collab-1` | 设计稿采样色值，只描述色号，不直接表达用途 |
| 语义层（semantic） | `--ud-color-brand`、`--ud-color-text`、`--ud-color-bg-surface` | 业务与组件的主要引用面；文字、图标、背景、描边、填充、阴影 |
| 组件层（component） | `--ud-button-bg`、`--ud-input-border-color` | 组件在自身根节点声明的状态变量，可在作用域内覆盖 |

实践约定：

- 组件 `theme.css` 只引用语义 token 和组件自己声明的变量；需要新颜色时优先复用语义层，而不是直接引用基础色。
- 只有颜色选择器色相区、图片查看器遮罩等“本身就是光谱/物理覆盖层”的地方允许写字面色，由测试白名单约束。
- 语义 token 在 light 和 dark 必须成对声明；组件主题里引用的每个语义 token 在两种主题下都必须可解析。

## 切换主题

核心就是给 `html` 加一个 `.dark` class。组件本身不依赖 VitePress 或任何应用框架，也不需要额外的主题 Provider：

```ts
document.documentElement.classList.add('dark')
document.documentElement.classList.remove('dark')
```

`useTheme` 是可选的便利封装。它会在 `onMounted` 后读取存储和系统偏好，只负责增删 `dark` class：

```vue
<script setup lang="ts">
import { useTheme } from '@universe-ui/vue'

const { mode, setMode } = useTheme()
</script>
```

注意：

- `useTheme` 的存储键目前是 `vitepress-theme-appearance`，这是文档站约定，不是组件运行时依赖。
- `useTheme` 在 `onMounted` 后才应用主题，SSR 场景可能先闪一次浅色；对首屏要求严格的应用应在 HTML 中内联脚本提前设置 `html.dark`，或自己管理 class，不使用 `useTheme`。
- 需要只影响局部区域时，可以在某个容器上写 `.dark`，变量会从该容器向下继承；注意组件通过 `Teleport` 渲染的弹层位于 `body` 下，仍然读取 `html.dark`。

## 覆盖 token

优先覆盖语义 token。全局主题覆盖要同时给出 light 和 dark 值：

```css
:root {
  --ud-color-brand: #1456f0;
  --ud-color-brand-hover: #336df4;
  --ud-color-brand-subtle: #e4ebfb;
}
.dark {
  --ud-color-brand-text: #7aa2ff;
  --ud-color-brand-subtle: #20305a;
}
```

品牌色不是单个变量：按钮、选中态、浅色洗底分别使用 `brand`、`brand-hover`、`brand-pressed`、`brand-text`、`brand-subtle*` 这一组 token，替换品牌色时应一起调整。

### 组件级覆盖

组件 `theme.css` 顶部的 `--ud-<component>-*` 变量在组件根节点声明，天然支持作用域覆盖：

```css
.my-form .ud-button--primary {
  --ud-button-bg: #1456f0;
  --ud-button-bg-hover: #336df4;
  --ud-button-radius: var(--ud-radius-full);
}
```

这类变量反映组件的状态（默认 / hover / active / disabled），比覆盖单个选择器颜色更稳定；组件文档尚未逐一列全所有可覆盖变量时，可先查看对应 `theme.css` 顶部的声明块。

## Dark theme 状态

- `.dark` 的值目前是**推导值**，`docs/design` 只有浅色设计稿；定稿前不应把它当作最终设计规范。
- 已经保障的部分：语义 token 明暗 parity、组件引用的 token 在明暗都能解析、正文/次要文字/占位符/图标/品牌文字/focus ring/状态文字等关键前景与 `bg-surface`（或 `bg-1`）的对比度下限、标签色板 option 文字对比度、dark 下 tag 主文字对比度、基础色与反馈色不在 `.dark` 中孤立新增。
- 已知缺口：浅色主题下部分 tag 主文字（如 yellow / orange / red）对比度低于 4.5；浅色功能文字（success / warning / danger）在 `bg-surface` 上低于 4.5；dark 阴影透明度未针对深色表面重新校准；brand 的 hover / pressed 仍沿用浅色蓝阶。这些需要在设计评审后调整 token 值。
- 阴影 token 的颜色在 `shadow.css` 的 `.dark` 中改为深色底，但各档 alpha 仍是浅色推导值。

## 约束与测试

- 语义 token 在 light/dark 都必须有值；`pnpm test` 会检查 parity。
- 正文、次要文字、占位符、图标和 focus ring 有对比度下限。
- `--ud-color-white-a*`、头像/评分等装饰色是跨主题常量，已列入测试白名单。
- 运行时换肤目前只支持 `.dark` 全局切换与 CSS 变量覆盖；`ConfigProvider` 负责尺寸、密度和 locale，不负责主题，也不支持局部 token 注入。
