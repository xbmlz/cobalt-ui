---
title: ProCard
description: 带标题、封面、头像、标签页、折叠和加载状态的 Pro 卡片。
---

# ProCard 高级卡片

ProCard 基于 `Card` 扩展，提供更完整的卡片头部结构和交互能力：标题 / 副标题 / 头像 / extra、封面、标签页、可折叠、加载骨架，以及页脚和操作区插槽。

:::demo pro-card/basic 基础卡片与加载态
:::

:::demo pro-card/cover 封面、操作区与选中状态
:::

## 卡片头部

```vue
<ProCard
  title="设计系统更新"
  subtitle="版本 2.6"
  avatar="/photos/photo-1.svg"
  collapsible
>
  <template #extra>
    <Tag color="green">进行中</Tag>
  </template>
  <!-- 内容 -->
</ProCard>
```

`title`、`subtitle`、`avatar` 都有同名插槽，`extra` 插槽显示在头部右侧。传入 `collapsible` 后头部右侧出现折叠按钮，折叠会隐藏卡片主体和页脚，同时触发 `collapse` 事件。

:::demo pro-card/header 标题、副标题、头像插槽与折叠事件
:::

## 标签页

通过 `tabs` 声明标签页，配合 `v-model:active-tab` 控制当前标签。内容可以通过 `#tab-{key}` 插槽区分，未提供时回退到默认插槽：

```ts
const tabs = [
  { key: 'overview', label: '概览' },
  { key: 'activity', label: '动态' },
  { key: 'archived', label: '归档', disabled: true },
]
```

```vue
<ProCard v-model:active-tab="activeTab" :tabs="tabs">
  <template #tab-overview>概览内容</template>
  <template #tab-activity>动态内容</template>
</ProCard>
```

:::demo pro-card/tabs 标签页切换、禁用标签与默认插槽回退
:::

## 加载与状态

- `loading` 为 `true` 时主体渲染骨架屏，并设置 `aria-busy`。
- `hoverable`、`clickable`、`selected`、`draggable`、`dragging` 会透传到底层 `Card`。
- `bordered`、`shadow`、`radius`、`surface`、`padding` 用于调整卡片外观。

:::demo pro-card/loading 加载骨架、交互状态与拖拽状态
:::

## API

### ProCard Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `title` | 标题 | `string` | - |
| `subtitle` | 副标题 | `string` | - |
| `cover` | 封面图片地址 | `string` | - |
| `avatar` | 头像图片地址 | `string` | - |
| `loading` | 加载状态，显示骨架屏 | `boolean` | `false` |
| `bordered` | 显示边框 | `boolean` | `true` |
| `shadow` | 阴影级别 | `'none' \| 's1' \| 's2' \| 's3' \| 's4' \| 's5'` | `'none'` |
| `radius` | 圆角 | `'xs' \| 's' \| 'm' \| 'l'` | `'m'` |
| `surface` | 背景 | `'white' \| 'muted'` | `'white'` |
| `padding` | 内容内边距 | `number \| string` | `12` |
| `hoverable` | 悬浮时提升阴影 | `boolean` | `false` |
| `clickable` | 可点击状态 | `boolean` | `false` |
| `selected` | 选中状态 | `boolean` | `false` |
| `draggable` | 启用原生拖拽 | `boolean` | `false` |
| `dragging` | 拖拽中状态 | `boolean` | `false` |
| `collapsible` | 显示折叠按钮 | `boolean` | `false` |
| `collapsed` | 折叠状态（`v-model:collapsed`） | `boolean` | `false` |
| `tabs` | 标签页配置 | `ProCardTab[]` | `[]` |
| `activeTab` | 当前标签（`v-model:active-tab`） | `string` | 首个可用标签 |

### ProCard Events

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| `click` | 点击可点击卡片 | `(event: MouseEvent)` |
| `dragstart` / `dragend` | 拖拽开始 / 结束 | `(event: DragEvent)` |
| `collapse` | 折叠状态改变 | `(collapsed: boolean)` |
| `tabChange` | 切换标签页 | `(key: string, tab: ProCardTab)` |

### ProCard Slots

| 名称 | 说明 |
| --- | --- |
| `cover` | 封面内容，未提供时使用 `cover` 图片 |
| `avatar` | 头像内容，未提供时使用 `avatar` 图片 |
| `title` / `subtitle` | 自定义标题 / 副标题 |
| `extra` | 头部右侧操作区 |
| `default` | 卡片内容 |
| `tab-{key}` | 标签页对应内容，作用域参数 `tab` |
| `footer` | 页脚内容 |
| `actions` | 页脚操作区 |

### ProCardTab

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| `key` | 标签键 | `string` |
| `label` | 标签文案 | `string` |
| `disabled` | 是否禁用 | `boolean` |
