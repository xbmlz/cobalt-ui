---
title: Pro 组件
description: 面向业务场景的 Universe UI Pro 高级组件。
---

# Pro 组件

Universe UI Pro 是在基础组件之上封装的高阶业务组件，独立维护在 `@universe-ui/pro` 包中。它复用 `@universe-ui/vue` 的视觉 Token 与基础能力，面向表格、表单、详情、布局和列表等中后台业务场景。

## 安装与使用

Pro 包依赖 `@universe-ui/vue` 和 Vue 3：

```bash
pnpm add @universe-ui/vue @universe-ui/pro
```

::: warning 暂未发布
`@universe-ui/vue` 与 `@universe-ui/pro` 目前是私有工作区包，尚未发布到 npm。仓库内直接通过 workspace 引用；完整的接入步骤见 [安装与使用](/pro/installation)。
:::

## 快速开始

```vue
<script setup lang="ts">
import type { ProTableColumn } from '@universe-ui/pro'
import { ProTable } from '@universe-ui/pro'

const columns: ProTableColumn[] = [
  { key: 'name', label: '姓名' },
  { key: 'department', label: '部门' },
]
</script>

<template>
  <ProTable :columns="columns" :data="data" />
</template>
```

## Pro 组件

| 组件 | 说明 |
| --- | --- |
| [ProCard 高级卡片](/pro/card) | 标题、封面、头像、标签页、折叠与加载状态 |
| [ProDescriptions 高级描述列表](/pro/descriptions) | schema 驱动的详情展示与异步加载 |
| [ProForm 高级表单](/pro/form) | schema 驱动字段、校验与异步提交 |
| [ProLayout 高级布局](/pro/layout) | 侧边 / 顶部导航、嵌套菜单与面包屑 |
| [ProList 高级列表](/pro/list) | metas 映射、请求分页与卡片式列表 |
| [ProSkeleton 骨架屏](/pro/skeleton) | 列表、描述列表与结果页占位骨架 |
| [ProTable 高级表格](/pro/table) | 请求驱动、搜索、树形、行内编辑与批量选择 |

## 与基础组件的关系

- `@universe-ui/pro` 只包含业务级组合组件，基础控件仍来自 `@universe-ui/vue`。
- Pro 组件使用同一套 `--ud-*` Token，主题与暗色模式无需单独配置。
- 每个 Pro 组件都导出对应的 TypeScript 类型，便于在项目中声明 schema。

## 设计规范

Pro 组件没有独立的原始设计稿，视觉规则按基础组件规范、`design/design-language/` 与派生规范组合。工程基线见仓库根目录 `design/pro-derived-specs.md`；与原始设计规范冲突时以原始规范为准。

下一步：[安装与使用](/pro/installation)。
