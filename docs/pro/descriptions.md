---
title: ProDescriptions
description: schema 驱动的详情展示组件，支持栅格、request 加载和值格式化。
---

# ProDescriptions 高级描述列表

ProDescriptions 用字段 schema 声明详情项，按栅格排列展示标签和值，支持空值占位、金额 / 日期 / 布尔 / Tag 格式化，以及基于 `request` 的异步加载。

:::demo pro-descriptions/basic 成员详情
:::

:::demo pro-descriptions/request request 异步加载与切换成员
:::

:::demo pro-descriptions/vertical 纵向布局与自定义标签插槽
:::

## 字段 schema

```ts
const items: ProDescriptionsItem[] = [
  { key: 'name', label: '姓名' },
  { key: 'status', label: '状态', valueType: 'tag', tagColor: 'green' },
  { key: 'budget', label: '月度预算', valueType: 'money' },
  { key: 'joined', label: '入职日期', valueType: 'date' },
  { key: 'notes', label: '备注', span: 2 },
]
```

`span` 可以指定一个字段跨几列；`formatter(value, data, index)` 优先于 `valueType`。空值（`null`、`undefined`、空字符串、空数组）显示 `emptyText`，字段也可以单独配置 `emptyText`。

:::demo pro-descriptions/schema span 跨列、formatter 与空值占位
:::

## 异步详情

传入 `request` 后，组件会在挂载和 `params` 变化时请求数据；新请求会取消旧请求，过期响应不会覆盖新数据：

```ts
const request: ProDescriptionsRequest = async (params) => {
  return await api.memberDetail(params.id)
}
```

```vue
<ProDescriptions
  :items="items"
  :request="request"
  :params="{ id: memberId }"
  @error="showError"
/>
```

请求错误会显示在详情区域内，并触发 `error` 事件。通过组件实例的 `refresh()` / `load()` 可以手动重新加载。

:::demo pro-descriptions/async 异步请求、错误处理与 refresh 刷新
:::

## 自定义内容

任意字段都可以用 `#item-{key}` 插槽替换默认内容，作用域参数为 `item`、`value`、`data`、`index`；`extra` 插槽可用于放置操作按钮。

<!-- 自定义详情字段示例 -->
```vue
<ProDescriptions :items="items" :data="data">
  <template #item-avatar="{ value }">
    <Avatar :src="value" />
  </template>
</ProDescriptions>
```

:::demo pro-descriptions/custom 自定义字段插槽与 extra 操作区
:::

## API

### ProDescriptions Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `items` | 详情项 schema | `ProDescriptionsItem[]` | - |
| `data` | 静态数据源 | `Record<string, unknown>` | `{}` |
| `request` | 异步数据源，返回详情对象 | `ProDescriptionsRequest` | - |
| `params` | 传给 `request` 的额外参数，变化后重新加载 | `Record<string, unknown>` | - |
| `columns` | 栅格列数 | `1 \| 2 \| 3 \| 4` | `3` |
| `layout` | 标签与值排列方式 | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `bordered` | 是否显示边框 | `boolean` | `false` |
| `responsive` | 窄屏折叠为单列 | `boolean` | `true` |
| `labelWidth` | 水平布局标签宽度 | `string \| number` | `'96px'` |
| `title` | 标题 | `string` | - |
| `description` | 说明 | `string` | - |
| `emptyText` | 空值占位文案 | `string` | `'-'` |

### ProDescriptions Events

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| `load` | 请求即将发出 | `params: Record<string, unknown>` |
| `success` | 请求成功 | `data: Record<string, unknown>` |
| `error` | 请求失败 | `error: unknown` |

### ProDescriptions Slots

| 名称 | 说明 |
| --- | --- |
| `extra` | 标题右侧的附加内容 |
| `item-{key}` | 自定义详情项，作用域参数 `item`、`value`、`data`、`index` |

### ProDescriptions Exposes

| 名称 | 说明 |
| --- | --- |
| `data` | 当前数据源 |
| `loading` / `error` | 当前加载与错误状态 |
| `load()` / `refresh()` | 重新发起请求 |

### ProDescriptionsItem

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| `key` | 数据字段名 | `string` |
| `label` | 标签文案 | `string` |
| `value` | 显式值，优先于 `data[key]` | `unknown` |
| `valueType` | 值格式化类型 | `'text' \| 'money' \| 'date' \| 'boolean' \| 'tag'` |
| `span` | 跨列数 | `number` |
| `formatter` | 自定义格式化，优先于 `valueType` | `(value, data, index) => string \| number` |
| `tagColor` | Tag 颜色，可静态指定或按值计算 | `TagColor \| ((value, data, index) => TagColor)` |
| `emptyText` | 当前字段的空值占位 | `string` |
