---
title: Result
description: 页面或操作结果反馈，支持语义状态与常见错误状态码。
---

# Result 结果

Result 用于展示操作完成、失败、无权限或页面不存在等结果状态。

## 基础用法

:::demo result/basic 成功结果
:::

## API

### Result Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `status` | 结果状态 | `'success' \| 'error' \| 'info' \| 'warning' \| '404' \| '403' \| '500'` | `'info'` |
| `title` | 标题 | `string` | - |
| `subTitle` | 辅助说明 | `string` | - |
| `icon` | 自定义图标 | `Component` | 按状态内置图标 |

### Result Slots

| 名称 | 说明 |
| --- | --- |
| `icon` | 自定义图标 |
| `title` | 自定义标题 |
| `subTitle` | 自定义辅助说明 |
| `content` / `default` | 结果内容区 |
| `extra` | 操作区 |
