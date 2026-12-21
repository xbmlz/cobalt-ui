---
title: Mentions
description: 多行输入框中的 @ 提及与候选选择。
---

# Mentions 提及

Mentions 基于多行输入框提供 `@` 提及能力，支持候选过滤、键盘选择和自定义触发前缀。

## 基础用法

:::demo mentions/basic @ 提及成员
:::

## API

### Mentions Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `options` | 候选列表 | `MentionsOption[]` | `[]` |
| `prefix` | 触发前缀，支持多个 | `string \| string[]` | `'@'` |
| `split` | 选择后追加的分隔符 | `string` | `' '` |
| `filterOption` | 自定义过滤函数，`false` 关闭过滤 | `false \| ((option, query) => boolean)` | 默认包含匹配 |
| `notFoundContent` | 无候选文案 | `string` | 全局 locale 的空结果文案 |
| `placeholder` | 占位文案 | `string` | - |
| `disabled` | 禁用状态 | `boolean` | `false` |
| `readonly` | 只读状态 | `boolean` | `false` |
| `rows` | 文本域行数 | `number` | `3` |
| `maxlength` | 最大输入长度 | `number` | - |
| `size` | 尺寸 | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `label` | 标签 | `string` | - |
| `message` | 辅助说明 | `string` | - |
| `error` | 错误状态 | `boolean` | `false` |
| `required` | 必填标识 | `boolean` | `false` |

### Mentions Events

| 事件 | 说明 |
| --- | --- |
| `change` | 输入内容变化 |
| `search` | 触发提及时的搜索词变化，参数为 `(query, prefix)` |
| `select` | 选择候选，参数为 `(option, prefix)` |

### Mentions Slots

| 名称 | 说明 |
| --- | --- |
| `option` | 自定义候选项，作用域提供 `option`、`index` |
