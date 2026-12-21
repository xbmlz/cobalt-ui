---
title: ProForm
description: 通过 schema 配置字段、栅格布局、校验与异步提交的表单组件。
---

# ProForm 高级表单

ProForm 基于 `Form` / `FormItem` 构建，用字段 schema 统一声明标签、控件类型、栅格跨度和校验规则，并封装提交、重置、异步 loading 与错误处理。

:::demo pro-form/basic 基础配置表单
:::

:::demo pro-form/horizontal 水平布局、自定义字段与操作区
:::

:::demo pro-form/linkage 字段联动、动态选项与隐藏清空
:::

## 字段 schema

```ts
const fields: ProFormField[] = [
  { name: 'name', label: '姓名', required: true, rules: { required: true, message: '请输入姓名' } },
  { name: 'department', label: '部门', type: 'select', options: departmentOptions },
  { name: 'budget', label: '月度预算', type: 'number', min: 0 },
  { name: 'joined', label: '入职日期', type: 'date' },
  { name: 'active', label: '启用状态', type: 'switch' },
  { name: 'notes', label: '备注', type: 'textarea', span: 2 },
]
```

支持 `input`、`textarea`、`number`、`select`、`switch`、`date`、`slot` 七种字段类型。字段的 `rules` 会传给 `FormItem`，提交时由底层 `Form` 统一校验；`defaultValue` 只在模型缺少该字段时生效。

:::demo pro-form/schema schema 字段类型、默认值与校验规则
:::

## 字段联动与动态显隐

`visible`、`disabled` 支持布尔值或 `(values) => boolean`；`options` 支持数组或 `(values) => SelectOption[]`，可用于根据其他字段动态切换下拉选项。

```ts
const fields: ProFormField[] = [
  { name: 'type', label: '主体类型', type: 'select', options: typeOptions },
  {
    name: 'company',
    label: '公司名称',
    visible: values => values.type === 'company',
    required: true,
  },
  {
    name: 'department',
    label: '部门',
    type: 'select',
    options: values => values.type === 'company' ? companyDepartments : personalDepartments,
  },
]
```

字段因 `visible` 变为隐藏时，默认会在下一个更新周期清空为默认值；设置 `clearOnHide: false` 可保留模型值。隐藏字段不会渲染，也不会参与 `Form` 校验。`fields` 本身也可以由 `computed` 生成，从而按业务状态动态增删字段。

:::demo pro-form/dynamic 动态显隐、动态选项、clearOnHide 与 computed 字段
:::

## 提交与重置

```vue
<ProForm
  v-model="model"
  :fields="fields"
  :submit="save"
  @reset="submitted = ''"
/>
```

- `submit` 可以返回 Promise，ProForm 会在等待期间给提交按钮加 loading，并禁用重置按钮。
- `submit` 返回 `false` 时不会触发 `submit` 事件。
- `submit` 抛出的错误会触发 `error` 事件，不会触发 `submit`。
- 点击重置会恢复挂载时的值并清除校验结果；也可以调用组件实例方法 `submit()`、`reset()`、`validate()`。

:::demo pro-form/submit-reset 异步提交 loading、错误处理、重置与实例方法
:::

## 布局

`columns`（1–4）、`layout`（`vertical` / `horizontal`）、`gap`、`label-width` 和 `responsive` 会透传给底层 `Form`。字段的 `span` 决定在栅格中占据几列；窄屏下响应式表单会自动折叠为单列。

:::demo pro-form/layout 布局模式、栅格列数、紧凑间距与字段跨度
:::

## 自定义字段

任何字段都可以通过 `#field-{name}` 插槽替换默认控件，插槽参数包括 `field`、`value`、`setValue`：

```vue
<ProForm :fields="fields" v-model="model">
  <template #field-avatar="{ value, setValue }">
    <ImagePicker :value="value" @change="setValue" />
  </template>
</ProForm>
```

`type: 'slot'` 的字段不渲染默认控件，适合完全由插槽接管的内容。`actions` 插槽可以替换默认提交 / 重置按钮，参数包括 `loading`、`submit`、`reset`。

:::demo pro-form/custom-field 自定义字段插槽与 actions 操作区
:::

## API

### ProForm Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `fields` | 字段 schema | `ProFormField[]` | - |
| `modelValue` | 表单值（`v-model`） | `Record<string, unknown>` | `{}` |
| `columns` | 栅格列数 | `1 \| 2 \| 3 \| 4` | `2` |
| `layout` | 标签布局 | `'vertical' \| 'horizontal'` | `'vertical'` |
| `size` | 控件尺寸 | `InputSize` | - |
| `disabled` | 禁用全部字段 | `boolean` | `false` |
| `responsive` | 窄屏折叠为单列 | `boolean` | `true` |
| `gap` | 表单项间距 | `'compact' \| 'default'` | `'default'` |
| `validateTrigger` | 校验触发时机 | `'blur' \| 'input' \| 'submit'` | `'blur'` |
| `labelWidth` | 水平布局标签宽度 | `string \| number` | `'120px'` |
| `scrollToError` | 提交失败时滚动到首个错误 | `boolean` | `false` |
| `title` | 表单标题 | `string` | - |
| `description` | 表单说明 | `string` | - |
| `submitText` | 提交按钮文案 | `string` | `'提交'` |
| `resetText` | 重置按钮文案 | `string` | `'重置'` |
| `showSubmit` | 显示默认提交按钮 | `boolean` | `true` |
| `showReset` | 显示默认重置按钮 | `boolean` | `true` |
| `loading` | 外部控制的提交 loading | `boolean` | `false` |
| `submit` | 提交处理函数，返回 Promise 时显示 loading | `ProFormSubmitHandler` | - |

### ProForm Events

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| `submit` | 校验通过并完成提交处理 | `values: Record<string, unknown>` |
| `reset` | 重置完成 | `values: Record<string, unknown>` |
| `invalid` | 校验失败 | `errors: FormErrors` |
| `error` | 提交处理抛出错误 | `error: unknown` |

### ProForm Slots

| 名称 | 说明 |
| --- | --- |
| `field-{name}` | 自定义字段控件，作用域参数 `field`、`value`、`setValue` |
| `actions` | 替换默认操作按钮，作用域参数 `loading`、`submit`、`reset` |

### ProForm Exposes

| 名称 | 说明 |
| --- | --- |
| `submit()` | 校验并执行提交 |
| `reset()` | 恢复挂载时值并触发 `reset` |
| `validate()` | 校验全部字段，返回 `Promise<boolean>` |
| `clearValidate(prop?)` | 清除全部或单个字段的校验结果 |
| `values` | 当前表单值 |
| `form` | 底层 `Form` 实例 |

### ProFormField

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| `name` | 字段名，同时作为 `FormItem.prop` | `string` |
| `label` | 标签文案 | `string` |
| `type` | 控件类型 | `'input' \| 'textarea' \| 'number' \| 'select' \| 'switch' \| 'date' \| 'slot'` |
| `options` | `select` 选项，可按表单值动态返回 | `SelectOption[] \| ((values) => SelectOption[])` |
| `multiple` | `select` 是否多选 | `boolean` |
| `min` / `max` / `step` | 数字字段配置 | `number` |
| `dateType` | 日期字段类型 | `DatePickerType` |
| `defaultValue` | 模型缺少字段时的默认值 | `unknown` |
| `span` | 栅格跨度 | `number` |
| `required` | 显示必填标记 | `boolean` |
| `disabled` | 禁用当前字段，可基于表单值动态判断 | `boolean \| ProFormFieldPredicate` |
| `visible` | 是否显示当前字段，可基于表单值动态判断 | `boolean \| ProFormFieldPredicate` |
| `clearOnHide` | 隐藏时是否清空为默认值 | `boolean`（默认 `true`） |
| `help` / `info` | 辅助说明与提示 | `string` |
| `rules` | 字段校验规则 | `FormRule \| FormRule[]` |

`ProFormFieldPredicate` 的类型为 `(values: Record<string, unknown>) => boolean`。
