---
title: ProLayout
description: 侧边或顶部导航的后台布局壳，支持嵌套菜单、折叠与面包屑。
---

# ProLayout 高级布局

ProLayout 提供页面级布局壳：侧边 / 顶部导航、嵌套菜单、品牌区、面包屑、可折叠侧栏、页头操作区和页脚插槽。菜单选中与折叠状态都支持 `v-model` 控制。

:::demo pro-layout/basic 后台布局示例
:::

:::demo pro-layout/top 顶部导航布局
:::

## 菜单

菜单项通过 `menuItems` 声明，支持图标组件、禁用态和任意层级的 `children`：

```ts
const menuItems: ProLayoutMenuItem[] = [
  { key: 'dashboard', label: '工作台' },
  {
    key: 'members',
    label: '成员管理',
    children: [
      { key: 'members-list', label: '成员列表' },
      { key: 'members-roles', label: '角色权限' },
    ],
  },
]
```

点击叶子菜单会更新 `selectedKey` 并触发 `menuClick(key, item)`。子菜单所在分支会自动展开；也可以主动点击父级展开或收起。侧边栏折叠后，含子项的菜单改为浮层展开，叶子项保留图标标题提示。

:::demo pro-layout/menu 嵌套菜单、图标、禁用项与 menuClick 事件
:::

## 侧栏与顶部布局

```vue
<ProLayout
  v-model:selected-key="selectedKey"
  v-model:collapsed="collapsed"
  title="Universe"
  subtitle="Admin"
  :menu-items="menuItems"
>
  <!-- 页面内容 -->
</ProLayout>
```

设置 `layout="top"` 会切换为顶部水平导航，隐藏侧栏，并在内容顶部显示面包屑。`fixedHeader` / `fixedSider` 可开启吸顶页头与固定侧栏。

:::demo pro-layout/layout-mode 侧栏与顶部布局切换及固定页头 / 侧栏
:::

## 面包屑

未传 `breadcrumb` 时，会根据 `selectedKey` 在菜单树中的路径自动生成面包屑；传入 `breadcrumb` 数组可手动覆盖，`showBreadcrumb: false` 可隐藏。

```ts
const breadcrumb = [
  { title: '首页', href: '/' },
  { title: '成员管理' },
  { title: '成员列表' },
]
```

:::demo pro-layout/breadcrumb 自动面包屑、手动覆盖与隐藏
:::

## 插槽

- `logo`：品牌图标，作用域包含 `collapsed`
- `title`：品牌标题区，作用域包含 `collapsed`
- `header-extra`：页头右侧操作区
- `sider-footer`：侧栏底部，作用域包含 `collapsed`
- `footer`：页脚内容
- `default`：主内容区

:::demo pro-layout/slots logo、title、header-extra、sider-footer、footer 与默认插槽
:::

## API

### ProLayout Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `menuItems` | 菜单项树 | `ProLayoutMenuItem[]` | `[]` |
| `title` | 品牌标题 | `string` | - |
| `subtitle` | 品牌副标题 | `string` | - |
| `logo` | 品牌图片地址 | `string` | - |
| `layout` | 布局模式 | `'side' \| 'top'` | `'side'` |
| `collapsed` | 侧栏折叠状态（`v-model:collapsed`） | `boolean` | `false` |
| `selectedKey` | 当前菜单键（`v-model:selected-key`） | `string` | `''` |
| `sider` | 是否显示侧栏 | `boolean` | `true` |
| `header` | 是否显示页头 | `boolean` | `true` |
| `footer` | 是否显示页脚 | `boolean` | `false` |
| `showCollapse` | 是否显示侧栏折叠按钮 | `boolean` | `true` |
| `siderWidth` | 侧栏宽度 | `string \| number` | `220` |
| `collapsedWidth` | 折叠后侧栏宽度 | `string \| number` | `64` |
| `fixedHeader` | 页头吸顶 | `boolean` | `false` |
| `fixedSider` | 侧栏固定 | `boolean` | `false` |
| `breadcrumb` | 手动面包屑配置 | `ProLayoutBreadcrumbItem[]` | 自动生成 |
| `showBreadcrumb` | 是否显示面包屑 | `boolean` | `true` |
| `defaultOpenKeys` | 默认展开的子菜单键 | `string[]` | `[]` |

### ProLayout Events

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| `menuClick` | 点击叶子菜单 | `(key: string, item: ProLayoutMenuItem)` |
| `collapse` | 折叠状态改变 | `(collapsed: boolean)` |

### ProLayout Slots

| 名称 | 说明 |
| --- | --- |
| `logo` | 自定义品牌图标，作用域 `{ collapsed }` |
| `title` | 自定义标题区，作用域 `{ collapsed }` |
| `header-extra` | 页头右侧内容 |
| `sider-footer` | 侧栏底部内容，作用域 `{ collapsed }` |
| `footer` | 页脚内容 |
| `default` | 页面内容 |

### ProLayoutMenuItem

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| `key` | 菜单键 | `string` |
| `label` | 菜单文案 | `string` |
| `icon` | 图标组件 | `Component` |
| `disabled` | 是否禁用 | `boolean` |
| `children` | 子菜单 | `ProLayoutMenuItem[]` |
