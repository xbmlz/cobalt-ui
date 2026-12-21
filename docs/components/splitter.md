---
title: Splitter
description: 分割面板，支持多面板、嵌套、折叠、约束、受控尺寸与键盘调整。
---

# Splitter 面板分割

Splitter 将内容区域拆分为多个 `SplitterPanel`，通过拖拽分隔条调整相邻面板的尺寸。组件参考 Ant Design 与 Element Plus 的 Splitter 能力设计，支持多面板、嵌套分割、可折叠面板、最小 / 最大尺寸、受控尺寸、动态增删面板与完整键盘操作。

## 基础用法

`SplitterPanel` 使用 `default-size` 设置初始占比，`min` / `max` 限制可调整范围；未指定初始尺寸的面板平分剩余空间。拖拽分隔条即可实时调整。

:::demo splitter/basic 拖拽调整面板宽度
:::

## 垂直布局

`layout: 'vertical'` 将面板上下排列，分隔条变为横向。

:::demo splitter/vertical 上下排列的面板
:::

## 多面板与受控尺寸

Splitter 支持任意数量的 `SplitterPanel`。传入 `v-model:sizes` 可以完全受控所有面板的百分比；面板的 `size` / `default-size` 支持数字（百分比）以及 `%`、`px` 字符串，`px` 会按可用面板区域换算为百分比。

:::demo splitter/multiple 三栏布局与受控尺寸
:::

## 面板约束与禁用状态

- `min` / `max` 约束拖拽与键盘调整的边界；约束冲突时以相邻面板可调整的交集为准。
- 面板 `resizable: false` 会禁止其相邻分隔条拖拽调整。
- `Splitter` 的 `disabled` 会禁用整个组件的拖拽、键盘调整和折叠操作。

:::demo splitter/constraints 最小 / 最大尺寸、固定面板与禁用状态
:::

## 可折叠面板

在 `SplitterPanel` 上设置 `collapsible`：悬停或聚焦分隔条时显示折叠按钮，也可以双击分隔条切换折叠。`collapsible` 也可写成 `{ start, end }` 控制面板从哪一侧的分隔条折叠：

- `start`：由面板前面的分隔条（左侧 / 上侧）触发。
- `end`：由面板后面的分隔条（右侧 / 下侧）触发。

折叠会把面板空间分配给相邻面板，展开时恢复折叠前的尺寸；`collapse` 事件会报告面板索引与折叠状态。

:::demo splitter/collapsible 折叠、展开与双击分隔条
:::

## 嵌套布局

`Splitter` 可以嵌套在 `SplitterPanel` 中，内层与外层分别维护独立的尺寸与交互状态。

:::demo splitter/nested 外层横向、内层纵向的嵌套分割
:::

## 动态面板

通过 `v-for` 动态增删 `SplitterPanel`，面板数量变化时会重新按配置计算尺寸；配合 `v-model:sizes` 可以在增删时同步受控尺寸。

:::demo splitter/dynamic 动态添加与移除面板
:::

## 事件

拖拽时依次触发 `resizeStart`、`resize`、`resizeEnd`，`update:sizes` 用于 `v-model:sizes` 同步；键盘调整与折叠操作会触发 `resize` 与 `collapse` 事件。

:::demo splitter/events 受控尺寸与事件日志
:::

## 无障碍

每个分隔条使用 `role="separator"` 与 `aria-orientation`，并暴露 `aria-valuemin`、`aria-valuemax`、`aria-valuenow` 与 `aria-disabled`。聚焦分隔条后可使用方向键按 `step` 调整，`Home` / `End` 跳到当前允许的最小 / 最大值，`Enter` / `Space` 在没有可调整空间时会切换相邻可折叠面板。可折叠面板的分隔条按钮提供独立的 `aria-label`。

:::demo splitter/a11y 键盘调整、折叠与无障碍语义
:::

## API

### Splitter Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `layout` | 分割方向：`horizontal` 左右排列，`vertical` 上下排列 | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `sizes` | 受控的面板占比数组（百分比），支持 `v-model:sizes` | `number[]` | - |
| `step` | 键盘调整步长（百分比） | `number` | `1` |
| `disabled` | 禁用拖拽、键盘调整与折叠 | `boolean` | `false` |
| `label` | 分隔条的无障碍名称 | `string` | `'Resize panels'` |

### Splitter Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| `update:sizes` | 面板尺寸变化，用于 `v-model:sizes` | `(sizes: number[])` |
| `resizeStart` | 开始拖拽时触发 | `(sizes: number[])` |
| `resize` | 拖拽、键盘调整或折叠导致尺寸变化时触发 | `(sizes: number[])` |
| `resizeEnd` | 结束拖拽时触发 | `(sizes: number[])` |
| `collapse` | 面板折叠或展开时触发 | `(index: number, collapsed: boolean)` |

### SplitterPanel Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `size` | 面板尺寸；数字与 `%` 表示百分比，`px` 表示像素 | `number \| string` | - |
| `defaultSize` | 初始尺寸，未传 `size` 时生效 | `number \| string` | - |
| `min` | 最小尺寸 | `number \| string` | `0` |
| `max` | 最大尺寸 | `number \| string` | `100%` |
| `collapsible` | 是否可折叠，或指定 `{ start, end }` 折叠方向 | `boolean \| { start?: boolean, end?: boolean }` | `false` |
| `resizable` | 是否允许调整相邻分隔条 | `boolean` | `true` |

### Slots

| 组件 | 名称 | 说明 |
| --- | --- | --- |
| `Splitter` | `default` | `SplitterPanel` 列表 |
| `SplitterPanel` | `default` | 面板内容 |

### CSS 变量

| 变量 | 说明 | 默认值 |
| --- | --- | --- |
| `--ud-splitter-bar-size` | 分隔条拖拽热区尺寸 | `--ud-space-4` |
| `--ud-splitter-line` | 分隔线颜色 | `--ud-color-divider` |
| `--ud-splitter-line-active` | 悬停 / 聚焦 / 拖拽时颜色 | `--ud-color-brand` |
| `--ud-splitter-collapse-bg` | 折叠按钮背景 | `--ud-color-bg-surface` |
| `--ud-splitter-collapse-border` | 折叠按钮描边 | `--ud-color-border` |
| `--ud-splitter-collapse-color` | 折叠按钮图标颜色 | `--ud-color-text-secondary` |
