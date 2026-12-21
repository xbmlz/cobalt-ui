---
title: ProList
description: 通过 metas 映射字段、request 加载数据并支持分页与插槽的列表组件。
---

# ProList 高级列表

ProList 面向卡片式列表和项目动态等场景：`metas` 负责标题、描述、头像、标签等字段映射，`request` 模式支持服务端分页与竞态取消，也支持本地数据和响应式栅格。

:::demo pro-list/basic 项目动态列表
:::

:::demo pro-list/request 请求模式、分类切换与分页
:::

## metas 字段映射

```ts
const metas: ProListMetas = {
  title: 'name',
  subtitle: 'owner',
  description: 'description',
  avatar: 'avatar',
  tags: 'tags',
  extra: 'updated',
}
```

每个字段都可以是数据键，或返回值的函数 `(item, index) => value`。`tags` 支持字符串、字符串数组，或 `{ label, color }` 对象数组。

:::demo pro-list/metas 字符串键与函数映射及多种 tags 写法
:::

## 本地与请求数据

- 本地模式：传 `data`，组件负责切片分页。
- 请求模式：传 `request`，组件把 `current`、`pageSize`、`params` 和 `AbortSignal` 合并成一个参数对象，并按返回的 `total` 分页。

```ts
const request: ProListRequest = async (params) => {
  const response = await api.list(params)
  return { data: response.list, total: response.total }
}
```

新请求会 abort 上一个请求；即使请求方忽略 `AbortSignal`，过期响应也会被丢弃。

:::demo pro-list/data-source 本地切片分页与 request 请求模式
:::

## 插槽

- `toolbar`：头部右侧操作区
- `item`：完全替换单条列表项，作用域参数 `item`、`index`
- `avatar`、`title`、`subtitle`、`description`、`tags`、`extra`、`content`：按区域自定义，作用域参数 `item`、`index`
- `actions`：列表项右侧操作区
- `empty`：空状态内容

:::demo pro-list/slots 区域插槽、toolbar、actions 与 empty 空状态
:::

## API

### ProList Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `data` | 本地列表数据 | `TableRow[]` | `[]` |
| `request` | 异步数据源，返回 `{ data, total }` | `ProListRequest` | - |
| `params` | 传给 `request` 的额外参数，变化后自动回到第一页重载 | `Record<string, unknown>` | - |
| `metas` | 列表展示字段映射 | `ProListMetas` | - |
| `itemKey` | 列表项的键字段 | `string` | `'id'` |
| `columns` | 栅格列数 | `number` | `1` |
| `bordered` | 列表项显示边框 | `boolean` | `true` |
| `hoverable` | 列表项悬浮阴影 | `boolean` | `false` |
| `responsive` | 窄屏折叠为单列 | `boolean` | `true` |
| `pagination` | 关闭分页，或配置默认页大小 / 可选页大小 / 总数文案 | `boolean \| ProListPagination` | `true` |
| `initialPageSize` | 初始页大小 | `number` | `10` |
| `pageSizeOptions` | 页大小选项 | `number[]` | `[10, 20, 50, 100]` |
| `title` | 列表标题 | `string` | - |
| `description` | 列表说明 | `string` | - |
| `emptyText` | 空状态文案 | `string` | `'暂无数据'` |
| `loading` | 外部控制的 loading | `boolean` | `false` |

### ProList Events

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| `load` | 请求即将发出 | `params: ProListRequestParams` |
| `success` | 请求成功 | `response: ProListResponse` |
| `error` | 请求失败或被 `success: false` 拒绝 | `error: unknown` |

### ProList Slots

| 名称 | 说明 |
| --- | --- |
| `toolbar` | 标题右侧操作区 |
| `item` | 替换整条列表项，作用域 `{ item, index }` |
| `avatar` / `title` / `subtitle` / `description` / `tags` / `extra` | 自定义对应区域 |
| `content` | 标题区域下方追加内容 |
| `actions` | 列表项右侧操作区 |
| `empty` | 空状态内容 |

### ProListMetas

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| `title` | 标题字段 | `string \| ((item, index) => unknown)` |
| `subtitle` | 副标题字段 | `string \| ((item, index) => unknown)` |
| `description` | 描述字段 | `string \| ((item, index) => unknown)` |
| `avatar` | 头像图片字段 | `string \| ((item, index) => unknown)` |
| `tags` | 标签字段 | `string \| ((item, index) => unknown)` |
| `extra` | 右侧附加字段 | `string \| ((item, index) => unknown)` |
