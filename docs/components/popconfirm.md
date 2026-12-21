---
title: Popconfirm
description: 点击触发的气泡确认框，用于轻量二次确认。
---

# Popconfirm 气泡确认框

Popconfirm 继承 Popover 的气泡能力，在触发器旁展示确认内容和操作按钮，适合删除、停用等轻量二次确认场景。

## 基础用法

:::demo popconfirm/basic 删除确认
:::

## API

### Popconfirm Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `title` | 确认标题 | `string` | - |
| `description` | 补充说明 | `string` | - |
| `okText` | 确认按钮文案 | `string` | 全局 locale 的“确定” |
| `cancelText` | 取消按钮文案 | `string` | 全局 locale 的“取消” |
| `okType` | 确认按钮类型 | `ButtonType` | `'primary'` |
| `cancelType` | 取消按钮类型 | `ButtonType` | `'secondary'` |
| `showCancel` | 是否显示取消按钮 | `boolean` | `true` |
| `disabled` | 禁用气泡确认 | `boolean` | `false` |
| `placement` | 弹出位置 | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` |
| `trigger` | 触发方式 | `'click' \| 'hover'` | `'click'` |
| `icon` | 自定义提示图标 | `Component` | 警告图标 |
| `width` | 气泡宽度 | `number \| string` | - |
| `open` | 受控展开状态，支持 `v-model:open` | `boolean` | `false` |

### Popconfirm Events

| 事件 | 说明 |
| --- | --- |
| `confirm` | 点击确认按钮 |
| `cancel` | 点击取消按钮 |
| `update:open` | 展开状态变化 |

### Popconfirm Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 触发器内容 |
| `title` | 自定义标题 |
| `description` | 自定义说明 |
| `icon` | 自定义图标 |
