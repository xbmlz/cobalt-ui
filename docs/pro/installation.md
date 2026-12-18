---
title: 安装与使用
description: 安装 @universe-ui/pro 并在 Vue 应用中使用 Pro 组件。
---

# 安装与使用

## 环境要求

- Vue `3.6.0-rc.14`（与 `@universe-ui/vue` 的 peer 依赖保持一致）
- `@universe-ui/vue`
- 项目支持 ESM 与 TypeScript

## 在当前仓库中开发

Pro 组件与基础组件位于同一个 workspace。安装依赖后启动文档站查看示例：

```bash
pnpm install
pnpm docs:dev
```

文档站默认地址是 `http://localhost:5173/`。

## 应用接入

发布后可通过包管理器安装：

```bash
pnpm add @universe-ui/vue @universe-ui/pro
```

::: warning 暂未发布
`@universe-ui/vue`、`@universe-ui/tokens` 与 `@universe-ui/pro` 目前是私有工作区包，尚未发布到 npm。在仓库内请使用 workspace 依赖，不要把 `link:` 或本地路径作为外部发布方案。
:::

## 引入组件

从 `@universe-ui/pro` 具名导入组件和类型：

```vue
<script setup lang="ts">
import type { ProFormField } from '@universe-ui/pro'
import { ProForm } from '@universe-ui/pro'

const fields: ProFormField[] = [
  { name: 'name', label: '姓名', required: true },
]
</script>

<template>
  <ProForm :fields="fields" />
</template>
```

Pro 包入口会自动引入自身的 `theme.css`。应用入口仍需按 [主题与 Dark Mode](/guide/theming) 引入 `@universe-ui/tokens`，基础组件样式由 `@universe-ui/vue` 的组件入口带入。

## 使用 ProTable

```vue
<script setup lang="ts">
import type { ProTableColumn } from '@universe-ui/pro'
import { ProTable } from '@universe-ui/pro'

const columns: ProTableColumn[] = [
  { key: 'name', label: '姓名', searchable: true },
  { key: 'department', label: '部门' },
]

const data = [
  { id: 1, name: '林安', department: '设计' },
]
</script>

<template>
  <ProTable
    title="成员列表"
    :columns="columns"
    :data="data"
    :pagination="false"
  />
</template>
```

请求模式、搜索折叠、树形数据、行内编辑等完整用法见 [ProTable](/pro/table)。

## 组件一览

| 组件 | 文档 |
| --- | --- |
| ProCard | [高级卡片](/pro/card) |
| ProDescriptions | [高级描述列表](/pro/descriptions) |
| ProForm | [高级表单](/pro/form) |
| ProLayout | [高级布局](/pro/layout) |
| ProList | [高级列表](/pro/list) |
| ProSkeleton | [骨架屏](/pro/skeleton) |
| ProTable | [高级表格](/pro/table) |

## 类型与扩展

Pro 组件导出的类型可用于构建自己的配置：

- `ProTableColumn`、`ProTableRequest`、`ProTableResponse`、`ProTableEditableConfig`、`ProTableBatchAction`
- `ProFormField`、`ProFormFieldPredicate`、`ProFormSubmitHandler`
- `ProDescriptionsItem`、`ProDescriptionsRequest`
- `ProLayoutMenuItem`、`ProLayoutBreadcrumbItem`
- `ProCardTab`
- `ProListMetas`、`ProListRequest`
- `ProSkeletonType`

返回 [Pro 总览](/pro/)。
