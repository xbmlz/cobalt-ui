---
title: ProSkeleton
description: 列表、描述列表和结果页的页面骨架屏。
---

# ProSkeleton 骨架屏

ProSkeleton 基于 `Skeleton` 组合出常用的页面级加载占位：列表、描述列表和结果页。默认带 `role="status"`、`aria-busy` 和加载文案，`active` 可开启波纹动画。

:::demo pro-skeleton/basic 列表与描述列表骨架屏
:::

:::demo pro-skeleton/result 结果页骨架屏
:::

## 使用方式

```vue
<ProSkeleton
  type="list"
  :rows="3"
  active
/>
```

三种形态：

- `list`：头像、标题行、描述行和右侧操作占位，适合列表 / 表格首次加载。
- `descriptions`：多列字段占位，适合详情页加载，`columns` 控制列数（1–4）。
- `result`：结果图标、标题、描述和操作按钮占位。

`showHeader` 可以隐藏头部骨架，`avatar: false` 会去掉列表项头像，`bordered: false` 取消外框。动画遵循系统的 `prefers-reduced-motion` 设置。

:::demo pro-skeleton/usage 三种形态与 active、showHeader、avatar、bordered 开关
:::

## API

### ProSkeleton Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `type` | 骨架屏形态 | `'list' \| 'descriptions' \| 'result'` | `'list'` |
| `rows` | 列表行数或描述区行数 | `number` | `4` |
| `columns` | 描述区列数（1–4） | `number` | `3` |
| `avatar` | 列表项是否显示头像骨架 | `boolean` | `true` |
| `active` | 是否启用波纹动画 | `boolean` | `false` |
| `showHeader` | 是否显示头部骨架 | `boolean` | `true` |
| `bordered` | 是否显示外框 | `boolean` | `true` |
| `label` | 无障碍加载文案 | `string` | `'加载中'` |
