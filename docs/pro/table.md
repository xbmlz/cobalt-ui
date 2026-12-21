---
title: ProTable
description: 通过 request 驱动的表格，内置搜索、工具栏、服务端分页排序、树形分组、列设置与全屏。
---

# ProTable 高级表格

ProTable 在 `Table` 之上补齐请求驱动的工作流：搜索条件、分页、排序、刷新、密度、列显隐、全屏以及树形 / 分组 / 拖拽等高级表格能力统一收口在一个组件里。它在 `request` 模式下把 `current`、`pageSize`、搜索字段和排序器合并成一个参数对象交给请求函数，并负责加载态、错误态、请求竞态和分页总数。

## 两种数据模式

:::demo pro-table/data-modes 本地模式与请求模式切换
:::

| 模式 | 用法 | 分页与排序 |
| --- | --- | --- |
| 请求模式 | 传 `request` | 由请求返回的 `total` 决定分页；排序和搜索通过参数交给服务端 |
| 本地模式 | 传 `data`，不传 `request` | 本地完成搜索过滤、排序和分页切片 |

请求函数接收同一个参数对象，返回 `{ data, total }`：

```ts
const request: ProTableRequest = async (params) => {
  // params.current、params.pageSize
  // 搜索字段、params.sorter，以及传入的 params
  const response = await api.list(params)
  return { data: response.list, total: response.total }
}
```

## 搜索字段

优先使用 `search-fields` 显式声明搜索项：

```ts
const searchFields = [
  { name: 'keyword', label: '关键词', placeholder: '姓名或手机号' },
  {
    name: 'department',
    label: '部门',
    type: 'select',
    options: [
      { value: 'design', label: '设计' },
      { value: 'engineer', label: '研发' },
    ],
  },
]
```

也可以直接在列上写 `searchable`，ProTable 会为这些列自动生成搜索项：

```ts
const columns: ProTableColumn[] = [
  { key: 'name', label: '姓名', searchable: true },
  {
    key: 'department',
    label: '部门',
    searchable: { type: 'select', options: departmentOptions },
  },
]
```

搜索值只有在点击“查询”或回车时才会进入请求，不会随每次输入触发请求。`resetSearch()` 会恢复默认值并回到第一页，`hideInSearch` 可阻止某一列进入自动生成的搜索区。

搜索项超过 `searchCollapseLimit`（默认 3）时会折叠，并显示“展开 / 收起”。`searchDefaultCollapsed` 控制初始状态，`searchCollapsible: false` 可关闭折叠。

:::demo pro-table/search 显式搜索字段与折叠
:::

## 工具栏与列设置

工具栏默认包含刷新、密度、列设置和全屏。`options` 可逐项关闭：

```vue
<ProTable
  :options="{ density: false, fullscreen: false }"
  :columns="columns"
  :request="request"
/>
```

列设置面板只影响当前表格实例的显隐与顺序状态；`hideInTable` 控制某一列是否默认隐藏，`hideInSearch` 单独控制搜索区。按钮括号中的数字表示当前可见列数（包含序号列）。序号列由 `show-index` 打开，会跟随分页计算当前页的起始序号。

列设置中的每一行都可以通过左侧拖拽手柄调整顺序：拖拽后会更新该列的 `order` 并立即作用于表头顺序；勾选 / 取消勾选只改变该列的 `show` 状态，不会丢失已调整的顺序。点击“恢复默认”会同时恢复默认显隐和原始列顺序。

传入 `persist-key` 后，列显隐与顺序都会写入 `localStorage` 并在挂载时恢复；也可以用 `v-model:column-state` 完全受控列状态。`columnState` 的值既兼容布尔值（仅表示显隐），也支持对象 `{ show?: boolean; order?: number }`（`order` 越小越靠前，对应 Ant Design ProTable 的列状态语义）。

```vue
<ProTable
  :request="request"
  :columns="columns"
  persist-key="users-table"
/>
```

:::demo pro-table/toolbar 工具栏、列设置与自定义操作
:::

## 高级表格能力

:::demo pro-table/tree 树形数据的本地模式
:::

:::demo pro-table/advanced 展开行与总结行
:::

ProTable 直接透传 `Table` 的树形、分组、拖拽和总结行能力：

| 属性 | 说明 |
| --- | --- |
| `tree` | 行数据带 `children`，首列显示展开箭头 |
| `expandable` | 显示独立展开列，配合 `expand` 插槽 |
| `groupBy` | 按列键聚合行并渲染可折叠的分组行 |
| `rowSortable` | 行拖拽手柄，拖放后触发 `rowMove` |
| `columnSortable` | 列拖拽手柄，拖放后触发 `columnMove` |
| `summaryPosition` | 总结行位于 `'top'` 或 `'bottom'` |

拖拽事件只负责报告 `from` / `to` 行键或列键，排序后的 `data` / `columns` 由调用方写回，和底层 `Table` 的契约一致。

## 行内编辑

在列的 `editable` 上开启编辑后，ProTable 会自动追加“操作”列。编辑态支持 `input`、`number`、`select`、`switch`、`date` 控件；点击保存会触发 `save` 事件（本地模式同时触发 `update:data`），点击取消会恢复原值。

```ts
const columns: ProTableColumn[] = [
  {
    key: 'name',
    label: '姓名',
    editable: {
      required: true,
      rules: { min: 2, message: '姓名至少 2 个字' },
    },
  },
  {
    key: 'department',
    label: '部门',
    editable: { type: 'select', required: true, options: departmentOptions },
  },
  { key: 'amount', label: '预算', valueType: 'money', editable: { type: 'number', min: 0 } },
  { key: 'active', label: '启用', valueType: 'boolean', editable: { type: 'switch' } },
]
```

可编辑配置支持 `required` 和 `rules`（`FormRule | FormRule[]`）。保存前会先校验当前行所有可编辑列；校验失败时在单元格下方显示错误并保持编辑态，不会调用 `save`。修改字段会清除该字段的错误。

`save(values, original)` 可以返回 `false` 让表格保持编辑态；返回 Promise 时保存按钮显示 loading，抛错时触发 `error` 事件并保持编辑态。请求模式下保存后可以调用 ProTable 实例的 `refresh()` 重新拉取数据。

:::demo pro-table/editable 行内编辑与校验
:::

## 批量操作

:::demo pro-table/selection 勾选与批量操作
:::

开启 `selectable` 后，勾选行会显示批量操作栏。通过 `batchActions` 可以声明内置按钮：

```ts
const batchActions: ProTableBatchAction[] = [
  {
    key: 'export',
    label: '批量导出',
    type: 'primary',
    onClick: async (keys, rows) => {
      await api.export(keys)
    },
  },
  {
    key: 'archive',
    label: '批量归档',
    clearOnSuccess: true,
  },
]
```

`onClick` 返回 Promise 时对应按钮显示 loading，同一时间只执行一个批量操作；返回 `false` 可取消后续事件。`clearOnSuccess: true` 会在成功后清空勾选，`disabled` 可按选中键和行数据动态禁用。无论是否配置 `onClick`，执行成功都会触发 `batchAction` 事件；也可以通过 `batch` 插槽追加自定义按钮。

## 错误与竞态

`request` 抛错或返回 `success: false` 时，表格会清空数据并把错误文案显示在空状态中，同时触发 `error` 事件。发起新请求会作废之前的响应，较晚返回的旧请求不会覆盖新数据。

每次请求都会收到一个 `AbortSignal`：新请求开始或 ProTable 卸载时，上一个请求的 signal 会被 abort。请求函数可以把 signal 传给 `fetch` 或取消令牌；即使请求方忽略 signal，ProTable 也会通过请求序号丢弃过期响应。

:::demo pro-table/error 请求失败与重试
:::

## 单元格展示

:::demo pro-table/cell-display 值类型与格式化
:::

:::demo pro-table/cell-slot cell 插槽自定义
:::

- `valueType: 'money'` 使用 `Intl.NumberFormat` 输出人民币金额。
- `valueType: 'date'` 使用 `Intl.DateTimeFormat` 输出日期。
- `valueType: 'boolean'` 输出“是 / 否”。
- `valueType: 'tag'` 使用 `Tag` 渲染，颜色由 `tagColor` 指定。
- `formatter(value, row, index)` 优先级最高，可完全接管展示。
- `cell` 插槽可接管所有非序号、非 Tag 单元格。

## 当前范围

当前版本已覆盖请求模式、本地模式、搜索与折叠、服务端分页与排序、刷新、密度、列显隐与持久化、全屏、加载 / 错误 / 竞态处理、请求取消、序号列、基础值类型格式化、行内编辑与校验、内置批量操作，以及树形、分组、行 / 列拖拽和总结行。schema 表单、跨字段联动校验和更复杂的批量确认流程仍属于后续版本；当前 ProTable 只负责高级表格本身，不宣称覆盖完整 Ant Design Pro 的所有能力。

:::demo pro-table/basic 请求驱动的成员列表完整示例
:::

## API

### ProTable Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `columns` | 列定义，兼容 `TableColumn` 并扩展 `searchable`、`valueType` 等字段 | `ProTableColumn[]` | - |
| `request` | 请求函数，接收分页、搜索、排序和外部参数 | `(params: ProTableRequestParams) => Promise<ProTableResponse>` | - |
| `data` | 本地数据；不传 `request` 时启用本地模式 | `TableRow[]` | `[]` |
| `params` | 合并进每次请求的额外参数，变化后自动回到第一页并重新请求 | `Record<string, unknown>` | - |
| `searchFields` | 显式搜索项；不传时从 `columns` 的 `searchable` 推导 | `ProTableSearchField[]` | - |
| `rowKey` | 行键字段 | `string` | `'id'` |
| `pagination` | 关闭分页，或配置默认页大小、可选页大小与总数文案 | `boolean \| ProTablePagination` | `true` |
| `initialPageSize` | 初始页大小，`pagination.defaultPageSize` 优先 | `number` | `10` |
| `pageSizeOptions` | 页大小选项，`pagination.pageSizes` 优先 | `number[]` | `[10, 20, 50, 100]` |
| `toolbar` | 是否显示工具栏 | `boolean` | `true` |
| `options` | 刷新、密度、列设置、全屏的开关 | `ProTableOptions` | 全部开启 |
| `title` | 表格标题 | `string` | - |
| `description` | 标题下方的说明 | `string` | - |
| `size` | 表格密度，工具栏密度选择器会同步修改 | `'compact' \| 'default' \| 'loose'` | `'default'` |
| `bordered` | 是否显示外边框 | `boolean` | `true` |
| `striped` | 是否使用斑马纹 | `boolean` | `false` |
| `height` | 表格主体高度，超出时内部滚动并固定表头 | `number \| string` | - |
| `emptyText` | 空状态文案；请求错误时显示错误信息 | `string` | `'暂无数据'` |
| `showIndex` | 是否显示序号列 | `boolean` | `false` |
| `selectable` | 是否启用勾选列与批量栏 | `boolean` | `false` |
| `tree` | 树形数据模式 | `boolean` | `false` |
| `expandable` | 显示独立展开列 | `boolean` | `false` |
| `groupBy` | 分组列键 | `string` | - |
| `rowSortable` | 行拖拽手柄，拖放触发 `rowMove` | `boolean` | `false` |
| `columnSortable` | 列拖拽手柄，拖放触发 `columnMove` | `boolean` | `false` |
| `summaryPosition` | 总结行位置 | `'top' \| 'bottom'` | `'bottom'` |
| `searchCollapsible` | 搜索项过多时是否允许折叠 | `boolean` | `true` |
| `searchDefaultCollapsed` | 搜索区初始是否折叠 | `boolean` | `true` |
| `searchCollapseLimit` | 折叠阈值 | `number` | `3` |
| `persistKey` | 列显隐与顺序的持久化键；写入 `localStorage` | `string` | `''` |
| `columnState` | 受控列状态（`v-model:column-state`）；支持布尔值或 `{ show, order }` | `Record<string, boolean \| ProTableColumnState>` | `{}` |
| `save` | 行内编辑保存回调；返回 `false` 保持编辑态 | `ProTableSaveHandler` | - |
| `batchActions` | 勾选后显示的内置批量操作按钮 | `ProTableBatchAction[]` | `[]` |

### ProTable Events

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| `load` | 请求即将发出 | `params: ProTableRequestParams` |
| `success` | 请求成功 | `response: ProTableResponse` |
| `error` | 请求失败或被 `success: false` 拒绝 | `error: unknown` |
| `rowMove` | 行被拖放到另一行 | `(from: string, to: string)` |
| `columnMove` | 列被拖放到另一列 | `(from: string, to: string)` |
| `edit` | 开始编辑一行 | `(row: TableRow)` |
| `cancel` | 取消编辑 | `(row: TableRow)` |
| `save` | 行内编辑保存成功 | `(values: TableRow, original: TableRow)` |
| `batchAction` | 批量操作执行成功 | `(key: string, selectedKeys: string[], rows: TableRow[])` |
| `update:data` | 本地模式保存后生成的新数据 | `(data: TableRow[])` |

### ProTable Slots

| 名称 | 说明 |
| --- | --- |
| `toolbar` | 工具栏左侧的附加内容 |
| `cell` | 自定义单元格，作用域参数 `column`、`value`、`row`、`index` |
| `expand` | 嵌套行内容，配合底层 `Table` 的 `expandable` 使用 |
| `summary` | 总结行内容 |
| `batch` | 批量操作栏，作用域参数 `selected`、`clear` |

### ProTable Exposes

| 名称 | 说明 |
| --- | --- |
| `load` / `refresh` | 使用当前参数重新请求 |
| `submitSearch` | 提交当前搜索条件并回到第一页 |
| `resetSearch` | 恢复搜索默认值并重新请求 |
| `page` / `pageSize` | 当前分页状态 |
| `loading` / `error` | 当前加载与错误状态 |
| `search` | 当前搜索值 |

### ProTableColumn

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| `searchable` | `true` 或搜索项配置，自动生成搜索字段 | `boolean \| ProTableSearchConfig` |
| `hideInSearch` | 不进入自动搜索区 | `boolean` |
| `hideInTable` | 默认在表格中隐藏，可在列设置中重新打开 | `boolean` |
| `valueType` | 基础值类型格式化 | `'text' \| 'money' \| 'date' \| 'boolean' \| 'tag'` |
| `formatter` | 自定义展示，优先于 `valueType` | `(value, row, index) => string \| number` |
| `tagColor` | `valueType="tag"` 时的标签颜色，可按行计算 | `TagColor \| ((value, row, index) => TagColor)` |
| `editable` | 开启该列行内编辑，可配置控件类型、选项和校验规则 | `boolean \| ProTableEditableConfig` |
| `ellipsis` | 单元格省略并显示悬停标题 | `boolean` |
| `tooltip` | 覆盖单元格的悬停标题 | `string` |

### ProTableColumnState

`columnState` 中每列的配置对象；`order` 越小越靠前，未设置的列按原始 `columns` 顺序排在已设置 `order` 的列之后。

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| `show` | 是否显示该列 | `boolean` |
| `order` | 列的排序位置 | `number` |

### ProTableEditableConfig

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| `type` | 编辑控件类型，默认 `input`（`money` / `date` / `boolean` 会推断对应控件） | `'input' \| 'number' \| 'select' \| 'switch' \| 'date'` |
| `options` | `select` 选项 | `SelectOption[]` |
| `multiple` | `select` 是否多选 | `boolean` |
| `placeholder` | 输入占位文案 | `string` |
| `min` / `max` / `step` | 数字输入配置 | `number` |
| `dateType` | 日期选择器类型 | `DatePickerType` |
| `required` | 保存前必填校验 | `boolean` |
| `rules` | 保存前校验规则 | `FormRule \| FormRule[]` |

### ProTableBatchAction

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| `key` | 操作键，同时作为按钮 loading 的标识 | `string` |
| `label` | 按钮文案 | `string` |
| `type` | 按钮类型 | `ButtonType` |
| `disabled` | 是否禁用，可按选中键与行数据动态判断 | `boolean \| ((keys, rows) => boolean)` |
| `clearOnSuccess` | 成功后是否清空勾选 | `boolean` |
| `onClick` | 点击回调，可返回 Promise 或 `false` | `(keys, rows, clear) => boolean \| void \| Promise<boolean \| void>` |

### ProTableRequestParams / ProTableResponse

```ts
interface ProTableRequestParams {
  current: number
  pageSize: number
  sorter?: { field: string, order: 'asc' | 'desc' }
  signal?: AbortSignal
  [key: string]: unknown
}

interface ProTableResponse<T extends TableRow = TableRow> {
  data: T[]
  total: number
  success?: boolean
  message?: string
}
```
