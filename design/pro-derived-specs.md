# Pro 派生组件规范

> 状态：**derived（由基础组件规范与 `design/design-language/` 推导）**，不是 Universe Design 的原始规范。
> Pro 组件是业务组合层：视觉和交互优先复用基础组件与 Token；与原始规范或基础组件规范冲突时，以原始规范为准。
> 覆盖范围：`@universe-ui/pro` 的 7 个组件。

## 推导原则

1. 优先复用已有基础组件，不复制其视觉规则。
2. 组合层只负责布局、间距、层级和状态编排。
3. 颜色、圆角、字体、阴影、描边、动效全部使用 `--ud-*` Token。
4. 新增数值若没有基础规范或设计图依据，标为 `inferred`，等待设计确认。

## 组件映射

| Pro 组件 | 参照基础组件/规范 | 派生结论 |
| --- | --- | --- |
| ProCard | Card、Tabs、Stack、Avatar | 表面/边框/圆角继承 Card；标签页继承 Tabs；头部组合使用 Stack 间距 |
| ProDescriptions | Card、Table、Typography、Empty、Spin | 栅格和留白参考 Table/Card；标签与值使用正文字阶；加载/空态复用基础反馈 |
| ProForm | Form、Input、Select、DatePicker、Switch、Button | 字段控件和校验继承 Form 体系；提交/重置继承 Button |
| ProLayout | Container、NavigationMenu、Breadcrumb、Stack、Card | 布局壳负责宽度/层级；菜单与面包屑继承导航规范；表面继承 Card |
| ProList | Card、Avatar、Tag、Pagination、Empty、Spin | 列表项表面继承 Card；头像/标签/分页/空态/加载复用基础组件 |
| ProSkeleton | Skeleton、Spin、Empty、Placeholder | 页面骨架组合基础 Skeleton；结构比例复用现有占位规范 |
| ProTable | Table、Form、Pagination、Button、Empty、Spin | 表格主体继承 Table；搜索区继承 Form/Input；分页、操作、空态、加载复用基础组件 |

## 组件规范卡

### pro-card

- **来源**：`design/component---data-display/card.md`、`design/component---data-display/tabs.md`、`design/component---data-display/avatar.md`、`design/component---data-display/tag.md`
- **派生规则**：
  - 外框、边框、阴影、圆角和 surface 继承 Card；默认 `radius: m`（8px）、`padding: 12px`。
  - 头部使用 Stack 间距：头部区域 gap 12px，标题/副标题间距 4px，extra 与标题组间距 8px。
  - 标题使用 16/24 Medium（h4），副标题使用 12/20 辅助文字。
  - 头部头像使用 36px 圆形，继承 Avatar 的圆形与 4N 扩展规则。
  - 标签页沿用 Tabs 的选中态品牌色与 2px 指示线，标签间距 16px。
  - loading 态渲染 ProSkeleton，并设置 `aria-busy`。
- **confirmed（2026-12-19）**：头部头像 36px、默认 padding 12px、折叠按钮 28px。

### pro-descriptions

- **来源**：`design/component---data-display/card.md`、`design/component---data-display/table.md`、`design/design-language/font.md`、`design/component---data-display/empty.md`、`design/component----feedback/loading.md`
- **派生规则**：
  - 字段列表使用响应式栅格：默认 3 列，支持 1–4 列；行间距 12px、列间距 20px。
  - 水平布局标签列默认 96px；标签和值均使用 14/22 正文，标签使用次级文字色，值使用主文字色。
  - 纵向布局使用 2px 间距；空值继承 Empty 的占位语义，使用 placeholder 色。
  - bordered 模式使用 1px Card 边框色外框与单元格分隔线，圆角 6px。
  - request 加载时复用 Spin，错误文字使用 danger 色；窄屏（<600px）单列折叠。
- **confirmed（2026-12-19）**：默认标签宽 96px、默认列间距 20px。

### pro-form

- **来源**：`design/component---data-entry/form.md`、`design/component---data-entry/input.md`、`design/component---data-entry/select.md`、`design/component---data-entry/date-picker.md`、`design/component---data-entry/switch.md`、`design/component---data-entry/button/button_basic.md`
- **派生规则**：
  - 字段 Schema 映射到 FormItem + Input / InputArea / InputNumber / Select / Switch / DatePicker；控件尺寸与状态继承各自基础规范。
  - 默认 2 列、垂直布局、labelWidth 120px，响应式在窄屏折叠为单列。
  - 提交与重置动作复用 Button；loading 时提交按钮展示 loading 态。
  - 字段联动只改变字段可见性、禁用态和选项，不新增视觉 Token。
  - 标题使用 14/22 Semibold，描述使用 12/20 次级文字，头部间距使用 4N。
- **confirmed（2026-12-19）**：默认 labelWidth 120px、默认 2 列。

### pro-layout

- **来源**：`design/component---navigation/navigation-menu.md`、`design/component---navigation/breadcrumb.md`、`design/component---data-display/card.md`、`design/component---data-display/container.md` 对应的布局原则与 `design/design-language/layout.md`
- **派生规则**：
  - 侧栏默认宽度 220px、折叠宽度 64px；布局间距和表面继承 Container/Card。
  - 菜单项继承 NavigationMenu：选中态使用品牌色和品牌浅底，折叠态无图标时显示首字 fallback。
  - 面包屑继承 Breadcrumb 的字号、分隔符与当前项样式；顶部布局自动生成面包屑。
  - 头部默认最小高度 56px，固定头部/侧栏使用 sticky；品牌区、菜单和内容区间距使用 `--ud-space-*`。
  - 侧栏宽度过渡使用 `--ud-motion-duration-base` 与 `--ud-motion-ease-default`；菜单箭头使用 fast 动效。
- **confirmed（2026-12-19）**：侧栏宽度 220/64px、头部最小高度 56px、菜单行高 36px。

### pro-list

- **来源**：`design/component---data-display/card.md`、`design/component---data-display/avatar.md`、`design/component---data-display/tag.md`、`design/component---navigation/pagination.md`、`design/component---data-display/empty.md`、`design/component----feedback/loading.md`
- **派生规则**：
  - 列表项继承 Card：surface 背景、8px 圆角、1px 边框色；内容内边距 12px。
  - 头像默认 40px 圆形；标题 14/22 Medium，副标题/描述/extra 使用 12/20 辅助文字。
  - 标签继承 Tag 语义色；分页复用 Pagination；空态/加载态复用 Empty/Spin。
  - 列表栅格默认 1 列，可按 `columns` 配置；小于 600px 时响应式折叠为单列。
  - hoverable 列表项使用 Card 阴影和边框反馈。
- **confirmed（2026-12-19）**：默认头像 40px、列表项内边距 12px。

### pro-skeleton

- **来源**：`design/component----feedback/loading.md`、`design/component---data-display/empty.md`、`design/component---data-display/placeholder.md`、`design/component---data-display/card.md`
- **派生规则**：
  - 容器继承 Card 的圆角（8px）、surface 背景与 1px 边框色；默认 padding 16px、块间距 16px。
  - `list`、`descriptions`、`result` 三种形态由基础 Skeleton 组合，尺寸比例复用基础占位规则。
  - 默认 rows 4、columns 3；窄屏描述列可收缩。
  - active 波纹动画遵循 `prefers-reduced-motion`；根节点保留 `role="status"` 与 `aria-busy`。
  - 默认加载文案来自 locale。
- **confirmed（2026-12-19）**：默认 rows 4、columns 3、脉冲周期 1.4s。

### pro-table

- **来源**：`design/component---data-display/table.md`、`design/component---data-entry/form.md`、`design/component---navigation/pagination.md`、`design/component---data-entry/button/button_basic.md`、`design/component---data-display/empty.md`、`design/component----feedback/loading.md`
- **派生规则**：
  - 表格主体继承 Table：行高、表头、边框、斑马纹、固定列、选择列、排序、树形与分组规则不重复定义。
  - 搜索区继承 Form/Input/Select：padding 12px、表单项 gap 12/16px、输入控件最小宽度 120px；搜索区外框使用 Card 边框与 10px 圆角。
  - 标题 14/22 Semibold，描述 12/20 次级文字；工具栏操作复用 Button。
  - 分页继承 Pagination；空态/加载态复用 Empty/Spin；密度、列设置、批量操作均使用基础控件。
  - 行内编辑复用的 Input/Select/DatePicker 继承各自状态规则，校验错误使用 danger 色。
  - 全屏模式固定定位、背景使用 `--ud-color-bg-1`，z-index 使用 `--ud-z-overlay`（1200）。
- **confirmed（2026-12-19）**：搜索字段 flex-basis 320px、密度选择框 96px、全屏 padding 20px、全屏 z-index 使用 `--ud-z-overlay`。

## 已确认的 Pro 推断项（confirmed，2026-12-19）

以下项目已通过推荐方案确认，仍属于推导基线，不是 Universe Design 的原始规范。

| 组件 | 已确认值 |
| --- | --- |
| ProCard | 头部头像 36px、默认 padding 12px、折叠按钮 28px |
| ProDescriptions | 标签宽度 96px、列间距 20px |
| ProForm | 默认 labelWidth 120px、默认 2 列 |
| ProLayout | 侧栏宽度 220/64px、头部最小高度 56px、菜单行高 36px |
| ProList | 头像 40px、列表项内边距 12px |
| ProSkeleton | 默认 rows 4 / columns 3、脉冲周期 1.4s |
| ProTable | 搜索字段 320px、密度选择 96px、全屏 padding 20px、全屏层级 `--ud-z-overlay`（1200） |

基础组件及派生组件规范见 [derived-specs.md](derived-specs.md)。
