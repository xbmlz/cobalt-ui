# 主题与 Dark Mode

Universe UI 的颜色、字体、圆角和阴影都通过 CSS 变量提供。light 值在 `:root`，dark 值在 `.dark`。组件只引用语义 token，不直接写颜色。

## 切换主题

是的，核心就是给 `html` 加一个 `.dark` class。组件本身不依赖 VitePress 或任何应用框架，也不需要额外的主题 Provider：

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

`useTheme` 目前的存储键是 `vitepress-theme-appearance`，因为本仓库的文档站使用 VitePress；这只是一个文档站约定，不是组件运行时的依赖。非 VitePress 应用可以完全忽略 `useTheme`，直接管理 `html.dark`；`THEME_STORAGE_KEY` 常量仍然导出，供需要读写这个 key 的代码使用。

## 覆盖 token

优先覆盖语义 token，例如：

```css
:root {
  --ud-color-brand: #1456f0;
}
.dark {
  --ud-color-brand-text: #7aa2ff;
}
```

Playground 的 `src/App.vue` 里可以直接写组件代码，token CSS 会自动注入 iframe。Docs 的 demo 预览使用 `--ud-color-bg-2`，因此会跟随 VitePress 的 dark 开关。

## 约束

- 语义 token 在 light/dark 都必须有值；`pnpm test` 会检查 parity。
- 正文、次要文字、占位符、图标和 focus ring 有对比度下限。
- `--ud-color-white-a*`、头像/评分等装饰色是跨主题常量，已列入测试白名单。
- `.dark` 的值目前是推导值，设计评审后才会成为最终规范。

## 全局配置

尺寸、密度和组件文案通过 `ConfigProvider` 统一配置，见 [全局配置与国际化](/guide/config)。主题 token 控制颜色，`ConfigProvider` 控制控件尺寸与 locale，两者可以同时使用。
