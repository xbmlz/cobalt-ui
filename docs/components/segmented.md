---
title: Segmented
description: 分段控制器，在少量互斥选项之间快速切换。
---

# Segmented 分段控制器

Segmented 用于在 2–5 个互斥选项之间切换，支持受控值、禁用项、块级布局和键盘操作。

## 基础用法

:::demo segmented/basic 时间粒度切换
:::

## API

### Segmented Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `options` | 选项列表 | `SegmentedOption[]` | `[]` |
| `modelValue` | 当前值，支持 `v-model` | `string \| number` | 第一个可用选项 |
| `disabled` | 禁用整个控件 | `boolean` | `false` |
| `size` | 尺寸 | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `block` | 撑满容器宽度 | `boolean` | `false` |
| `vertical` | 垂直排列 | `boolean` | `false` |
| `ariaLabel` | 无障碍标签 | `string` | - |

### Segmented Events

| 事件 | 说明 |
| --- | --- |
| `change` | 选中值变化 |

### Segmented Slots

| 名称 | 说明 |
| --- | --- |
| `option` | 自定义选项内容，作用域提供 `option`、`selected` |
| `icon` | 自定义选项图标 |
