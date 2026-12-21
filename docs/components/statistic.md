---
title: Statistic
description: 展示关键指标数值，支持精度、千分位、前后缀和自定义格式化。
---

# Statistic 统计数值

Statistic 用于指标卡、看板和详情页中的数值展示。

## 基础用法

:::demo statistic/basic 预算与同比增长
:::

## API

### Statistic Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `title` | 指标标题 | `string` | - |
| `value` | 指标值 | `string \| number` | `''` |
| `precision` | 小数位数 | `number` | - |
| `groupSeparator` | 千分位分隔符 | `string` | `','` |
| `decimalSeparator` | 小数分隔符 | `string` | `'.'` |
| `prefix` | 数值前缀 | `string` | - |
| `suffix` | 数值后缀 | `string` | - |
| `formatter` | 自定义格式化函数 | `(value) => string` | - |

### Statistic Slots

| 名称 | 说明 |
| --- | --- |
| `title` | 自定义标题 |
| `prefix` | 自定义前缀 |
| `value` | 自定义数值内容，作用域提供 `formatted` |
| `suffix` | 自定义后缀 |
