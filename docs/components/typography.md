---
title: Typography
description: 标题、正文、文本样式与链接的统一排版组件。
---

# Typography 排版

Typography 提供标题、正文、文本和链接等排版原子，统一使用设计系统的字号、行高、字重和语义色。

## 基础用法

:::demo typography/basic 标题、正文与文本样式
:::

## API

### TypographyTitle

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `level` | 标题级别，对应 `h1`–`h5` | `1 \| 2 \| 3 \| 4 \| 5` | `1` |

### TypographyText / TypographyParagraph

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `type` | 语义颜色 | `'secondary' \| 'success' \| 'warning' \| 'danger'` | - |
| `disabled` | 禁用态 | `boolean` | `false` |
| `strong` | 加粗 | `boolean` | `false` |
| `italic` | 斜体 | `boolean` | `false` |
| `underline` | 下划线 | `boolean` | `false` |
| `delete` | 删除线 | `boolean` | `false` |
| `code` | 代码样式 | `boolean` | `false` |
| `mark` | 高亮标记 | `boolean` | `false` |
| `keyboard` | 键盘按键样式 | `boolean` | `false` |
| `copyable` | 显示复制按钮 | `boolean` | `false` |
| `ellipsis` | 省略配置，支持 `{ rows?: number }` | `boolean \| { rows?: number }` | - |

### TypographyLink

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `href` | 链接地址 | `string` | - |
| `target` | 链接打开方式 | `string` | - |
| `disabled` | 禁用链接 | `boolean` | `false` |
| 其他文本属性 | 同 TypographyText，不含 `copyable` | - | - |
