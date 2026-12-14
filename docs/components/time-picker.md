---
title: TimePicker
description: 选择符合要求的格式化时间点。
---

# TimePicker 时间选择器

时间选择器由输入框和下拉选择器组成，用于选择预约、提醒或通用时间点。支持同时选择时分和独立选择时分两种模式。

## 使用规则

- 时间间隔大于等于 15 分钟时，使用时分合并选项；小于 15 分钟时，使用时分独立选项。
- 合并模式适合 15 / 30 / 60 分钟的步进；独立模式的分钟间隔必须能整除 60。
- 输入框遵循 Input 的高度：`sm` 28px、`md` 32px、`lg` 40px。
- 默认开启清除；点击选择器外保存已选时间，按 Esc 取消本次草稿。

## 时分合并

时间间隔大于等于 15 分钟时，选项按时分合并展示。

:::demo time-picker/basic 基础时分选择
:::

## 独立选择时和分

`mode="split"` 将时、分（以及可选的秒）拆成独立列。`minute-step` 默认 15，设为小于 15 时组件会自动使用独立模式。

:::demo time-picker/split 独立时分秒
:::

## 12 小时制

`use12-hours` 将时间显示为 12 小时制；独立模式会额外显示 AM / PM 列。`show-seconds` 控制输入和选择面板是否精确到秒。

:::demo time-picker/twelve 12 小时制与此刻
:::

## 状态与确认

`disabled-time` 接收格式化后的时间字符串，可禁用连续时间段；`hide-disabled-options` 控制是否隐藏禁用项。`confirmable` 显示取消 / 确定底栏；`show-now` 显示「此刻」入口。

:::demo time-picker/states 禁用、确认与错误状态
:::

## 实现范围

已实现：时分合并、独立时分秒、12 小时制、步进、秒、禁用时间、隐藏禁用项、清除、此刻、确认与取消、尺寸和错误状态。

日期 + 时间合并面板请使用 DatePicker 的 `show-time`；尚未实现时间段选择器的联动和移动端特殊布局。

## API

### TimePicker Models

| 名称 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `v-model` | 当前时间字符串 | `string \| null` | `null` |

### TimePicker Attributes

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `mode` | 合并或独立选择 | `'combined' \| 'split'` | 根据 `minuteStep` 推断 |
| `format` | 输入 / 输出格式 | `string` | `HH:mm` |
| `minuteStep` | 分钟步进 | `number` | `15` |
| `hourStep` | 小时步进 | `number` | `1` |
| `secondStep` | 秒步进 | `number` | `1` |
| `use12Hours` | 是否使用 12 小时制 | `boolean` | `false` |
| `showSeconds` | 是否精确到秒 | `boolean` | `false` |
| `disabledTime` | 禁用时间；参数为格式化后的时间 | `(value: string) => boolean` | - |
| `hideDisabledOptions` | 是否隐藏禁用项 | `boolean` | `false` |
| `showNow` | 是否显示「此刻」 | `boolean` | `false` |
| `confirmable` | 是否显示取消 / 确定底栏 | `boolean` | `false` |
| `clearable` | 是否显示清除按钮 | `boolean` | `true` |
| `size` | 尺寸 | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `disabled` | 是否禁用 | `boolean` | `false` |
| `readonly` | 是否只读 | `boolean` | `false` |
| `error` | 是否显示错误状态 | `boolean` | `false` |
| `required` | 是否显示必填标记 | `boolean` | `false` |
| `label` | 字段标签 | `string` | - |
| `placeholder` | 占位文本 | `string` | `'Select time'` |
| `message` | 辅助或错误文案 | `string` | - |

### TimePicker Exposes

| 名称 | 说明 |
| --- | --- |
| `focus` | 让输入框获得焦点 |
