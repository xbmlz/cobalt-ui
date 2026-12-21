---
title: Affix
description: 将元素固定在视口或指定滚动容器的指定位置。
---

# Affix 固钉

Affix 在页面或滚动容器滚动时将内容固定到顶部或底部，同时保留原位置的占位，避免布局跳动。

## 基础用法

:::demo affix/basic 滚动容器内吸顶
:::

## API

### Affix Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `offsetTop` | 距离目标容器顶部的偏移 | `number` | `0`，设置 `offsetBottom` 时不生效 |
| `offsetBottom` | 距离目标容器底部的偏移 | `number` | - |
| `target` | 自定义滚动容器，默认窗口 | `() => HTMLElement \| Window \| null` | `window` |
| `zIndex` | 固定时的层级 | `number` | `100` |

### Affix Events

| 事件 | 说明 |
| --- | --- |
| `change` | 固钉状态变化，参数为 `affixed` |

### Affix Expose

| 名称 | 说明 |
| --- | --- |
| `updatePosition` | 手动重新计算固钉位置 |
| `affixed` | 当前是否处于固钉状态 |
