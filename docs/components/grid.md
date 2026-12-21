---
title: Grid
description: 24 列响应式栅格布局，支持间距、对齐、偏移、排序与弹性填充。
---

# Grid 栅格

`Row` 与 `Col` 提供 24 列栅格系统，通过 `span` 划分列宽，配合 `gutter` 控制间距，并支持 `xs` 至 `xxl` 六个响应式断点与 `flex` 弹性布局。

## 基础栅格

每行使用 `Row` 包裹 `Col`，24 列等分；`Col` 的 `span` 表示占据的列数。

:::demo grid/basic 基础栅格与列宽
:::

## 间距

- `gutter` 为数字时设置水平间距。
- 传入数组 `[horizontal, vertical]` 同时设置水平与垂直间距。
- 传入对象 `{ xs, sm, md, lg, xl, xxl }` 按断点设置间距；未设置的较大断点沿用已生效的值。

`Row` 通过左右负外边距抵消列内边距，使栅格两侧与容器边缘对齐；换行时使用 `row-gap` 控制行间距。

:::demo grid/gutter 水平与垂直间距
:::

## 对齐与换行

`justify` 控制主轴对齐，`align` 控制交叉轴对齐；默认自动换行，`wrap: false` 时保持单行。

:::demo grid/align 主轴与交叉轴对齐
:::

## 偏移与排序

- `offset` 增加当前列左侧偏移列数。
- `order` 控制列在行内的显示顺序。
- `push` / `pull` 通过相对定位左右移动列。

:::demo grid/offset 列偏移与排序
:::

## 响应式

`Col` 的 `xs`、`sm`、`md`、`lg`、`xl`、`xxl` 可传数字（等价于 `span`）或对象，分别配置该断点下的 `span`、`offset`、`push`、`pull`、`order` 与 `flex`。`xs` 作用于小于 `576px` 的视口，其余断点从对应最小宽度开始生效；`span: 0` 在该断点隐藏列。

:::demo grid/responsive 响应式列宽与 flex 填充
:::

## 实现范围

- 纯 CSS 实现响应式栅格，不依赖 JS 断点监听，服务端渲染保持一致。
- 支持 24 列、响应式 `gutter`、`align`、`justify`、`wrap`、`offset`、`push`、`pull`、`order` 与 `flex`。
- 栅格只负责布局，不提供视觉样式、主题色或无障碍语义。

:::demo grid/scope 24 列、响应式与弹性填充
:::

## API

### Grid Breakpoints

| 断点 | 生效范围 |
| --- | --- |
| `xs` | `< 576px` |
| `sm` | `≥ 576px` |
| `md` | `≥ 768px` |
| `lg` | `≥ 992px` |
| `xl` | `≥ 1200px` |
| `xxl` | `≥ 1600px` |

### Row Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `gutter` | 栅格间距；数字为水平间距，数组为 `[水平, 垂直]`，对象按断点配置 | `number \| Partial<Record<GridBreakpoint, number>> \| RowGutterValue[]` | `0` |
| `align` | 交叉轴对齐 | `'top' \| 'middle' \| 'bottom' \| 'stretch'` | `'top'` |
| `justify` | 主轴对齐 | `'start' \| 'end' \| 'center' \| 'space-around' \| 'space-between' \| 'space-evenly'` | `'start'` |
| `wrap` | 是否自动换行 | `boolean` | `true` |

### Col Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `span` | 占据的列数（0–24）；`0` 隐藏 | `number` | `24` |
| `offset` | 左侧偏移列数 | `number` | `0` |
| `push` | 向右移动列数 | `number` | `0` |
| `pull` | 向左移动列数 | `number` | `0` |
| `order` | 显示顺序 | `number` | `0` |
| `flex` | 弹性布局简写；设置后覆盖 `span` 宽度 | `number \| string` | - |
| `xs` | 超小屏配置 | `number \| ColSizeObject` | - |
| `sm` | 小屏配置 | `number \| ColSizeObject` | - |
| `md` | 中屏配置 | `number \| ColSizeObject` | - |
| `lg` | 大屏配置 | `number \| ColSizeObject` | - |
| `xl` | 超大屏配置 | `number \| ColSizeObject` | - |
| `xxl` | 超超大屏配置 | `number \| ColSizeObject` | - |

### ColSizeObject

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| `span` | 占据的列数（0–24） | `number` |
| `offset` | 左侧偏移列数 | `number` |
| `push` | 向右移动列数 | `number` |
| `pull` | 向左移动列数 | `number` |
| `order` | 显示顺序 | `number` |
| `flex` | 弹性布局简写 | `number \| string` |

### Slots

| 组件 | 名称 | 说明 |
| --- | --- | --- |
| `Row` | `default` | 栅格列 `Col` |
| `Col` | `default` | 列内容 |
