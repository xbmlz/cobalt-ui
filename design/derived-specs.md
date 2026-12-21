# 派生组件规范

> 状态：**derived（由已有规范推导）**，不是 Universe Design 的原始规范。
> 当本文与 `design/` 下 44 份独立组件规范或设计图冲突时，以原始规范与图面为准。
> 本文只覆盖没有独立规范的 42 个基础组件；Pro 组件不在此范围内。

## 推导原则

1. 有同族组件时，直接继承同族规范（尺寸、圆角、间距、状态、颜色角色）。
2. 组合组件分别继承各子组件规范，例如 AutoComplete = Input + Select。
3. 没有同族时，只使用 `design/design-language/` 中的 Token 与 44 份规范共享的尺寸体系。
4. 原文明确写出的值标为 **specified**；从 2× 设计图量出的值标为 **measured**；两者都没有的组件级数值标为 **inferred**。
5. 组件 `theme.css` 只引用 `--ud-*` Token，不新增原始色值。

## 共享继承基线

| 项目 | 派生规则 | 来源 |
| --- | --- | --- |
| 控件高度 | XS 24 / SM 28 / MD 32 / LG 40 / XL 48px | Button、Input、Select、Pagination 控件规范 |
| 间距 | 4 / 8 / 12 / 16 / 24px，分别对应 `--ud-space-1/3/4/5/7` | 44 份组件规范的 4N 间距 |
| 圆角 | XS 4 / S 6 / M 8 / L 10 / full | `design/design-language/style.md` |
| 主色 | `--ud-color-brand` = `#1456F0` | `design/design-language/color.md` |
| 正文 | 14px / 22px / Regular | `design/design-language/font.md` |
| 辅助文字 | 12px / 20px | 同上 |
| 焦点态 | 统一使用 `--ud-color-focus-ring` 的 2px outline，交互元素支持 `:focus-visible` | Button、Tabs、Listbox 等规范 |
| 触控区域 | 移动端不小于 44px | Avatar 规范的 4N 触控要求 |
| 禁用态 | 文字使用 `--ud-color-text-disabled`，背景使用 disabled fill | Input、Button、Checkbox |

## 组件映射与推导等级

等级说明：A 直接同族继承；B 组合继承；C 设计语言兜底；D 含组件级推断，现已设计确认。

| 组件 | 参照规范 | 推导结论 | 等级 |
| --- | --- | --- | --- |
| Alert | Notice | 提示结构、类型色、关闭与操作位继承 Notice | A |
| AutoComplete | Input + Select | 输入框继承 Input，菜单与选项继承 Select | B |
| BottomTabs | Tabs + NavigationMenu + Avatar | 文本/选中态继承 Tabs，触控高度不小于 44px | D |
| Calendar | DatePicker | 日历面板与单元格状态继承 DatePicker | A |
| Carousel | Tabs + Pagination + Motion | 指示器复用圆点/分页视觉，切换使用现有 motion Token | D |
| ChatBubble | Card + Avatar + Typography | 气泡表面继承 Card，头像尺寸与间距继承 Avatar | D |
| CommandPalette | Dialog + Input + Select/Dropdown | 遮罩/面板继承 Dialog，搜索继承 Input，命令项继承列表选项 | B |
| Container | Card + Layout | 内边距与圆角继承 Card；宽度由使用场景决定 | C |
| Divider | Design Language style/color | 1px 使用 `--ud-border-width`，文字使用辅助字号 | C |
| Dock | NavigationMenu + Button Icon + Avatar | 图标按钮继承 Button Icon，选中态用品牌色，触控不小于 44px | D |
| Indicator | Badge | 点状指示器继承 Badge 的 6/8/10px 档 | A |
| InputChips | Input + Tag | 外层继承 Input，Chip 继承 Tag | B |
| InputMask | Input | 外观完全继承 Input | A |
| KeyboardKey | Tag + Typography + Button | 4px 圆角、键帽边框与中性色，小尺寸用辅助字号 | D |
| Knob | Slider + Input | 交互状态继承 Slider，数值输入继承 Input | B |
| Listbox | Select + Dropdown | 选项高度 32px、菜单圆角 6px、选中/禁用态继承 Select | A |
| Mockup | Card + Typography | 外框与阴影继承 Card，标题使用 14px Medium | D |
| OrderList | Table + Card | 行高/拖拽透明规则继承 Table，表面继承 Card | B |
| OtpInput | Input | 格子高度、边框、焦点、错误、禁用态继承 Input | A |
| Splitter | ScrollBar + Layout | 分隔线使用 1px 边框色，悬停/聚焦/拖拽切品牌色；折叠按钮继承 Button Icon 交互 | D |
| PasswordIndicator | Progress + Input + Notice | 强度条继承 Progress（4px 高、2px 圆角），颜色映射语义色 | B |
| QrCode | Placeholder + Card | 白底高对比、圆角继承 Card，失败态继承 Placeholder | C |
| RichTextEditor | Input + Form + Button + Tooltip | 编辑区继承 Input，工具栏按钮继承 Button Icon | B |
| ScrollTop | Button Float + Button Icon | 全圆角悬浮按钮，尺寸使用 40px/48px 控制高度 | A |
| SelectButton | Select + Button + Radio Button | 触发框继承 Select，选项继承 Radio Button | B |
| SignaturePad | Input + Upload | 画布边框/焦点/错误态继承 Input，操作按钮继承 Button | D |
| SpeedDial | Button Float + Dropdown + Tooltip | 主按钮继承浮动按钮，动作列表继承 Dropdown | B |
| Stack | Layout + Card + spacing | 只负责布局，不引入颜色和边框，间距使用 spacing Token | C |
| Swap | Motion + Button Icon | 容器无视觉，切换使用现有 motion Token | C |
| ToggleButton | Button + Radio Button | 未选中继承 Button Secondary，选中继承 Button Primary 逻辑 | A |
| Tour | Popover + Dialog + Button + Steps | 气泡继承 Popover，遮罩继承 Dialog，步骤状态继承 Steps | B |
| Tree | TreeSelect + Checkbox + Select | 节点行高继承列表选项，勾选框继承 Checkbox（16px/4px） | A |
| VirtualScroller | ScrollBar + Table | 不新增视觉，滚动条继承 ScrollBar，表格行高继承 Table | C |
| Watermark | Color + Typography + Table | 中性色文字叠加，不抢交互层级，间距遵循 4N | D |

## 组件规范卡

### alert

- **来源**：`design/component----feedback/notice.md`
- **派生规则**：复用 Notice 的结构、语义色、圆角与关闭/操作位；不单独定义高度。
- **状态**：info / success / warning / error；可关闭时关闭按钮与 Notice 一致。

### auto-complete

- **来源**：`design/component---data-entry/input.md`、`design/component---data-entry/select.md`
- **派生规则**：输入框 28/32/40px 高度；菜单最大高度 246px、圆角 6px、选项最小高度 32px；无结果态继承 Empty。
- **状态**：默认、悬停、选中、禁用、错误、聚焦；菜单选项支持键盘 active 与 `:focus-visible`。

### bottom-tabs

- **来源**：`design/component---data-display/tabs.md`、`design/component---navigation/navigation-menu.md`、`design/component---data-display/avatar.md`
- **派生规则**：文本 12px 辅助档、图标 24px；选中态使用品牌色；标签项触控高度不小于 44px；固定定位预留 `env(safe-area-inset-bottom)`。
- **confirmed（2026-12-19）**：56px 容器高度、14px 徽标高度。

### calendar

- **来源**：`design/component---data-entry/date-picker.md`
- **派生规则**：面板宽度 252px、单元格 36px、圆角 8px；日期状态（today / selected / range / disabled）与 DatePicker 一致。

### carousel

- **来源**：`design/component---data-display/tabs.md`、`design/component---navigation/pagination.md`、`design/design-language/animation.md`
- **派生规则**：箭头按钮 32px（继承控件 MD 高度）；指示圆点使用现有 6px 点状指示样式；切换使用 motion Token 并支持 `prefers-reduced-motion`。
- **confirmed（2026-12-19）**：默认高度 240px、自动播放 4000ms。

### chat-bubble

- **来源**：`design/component---data-display/card.md`、`design/component---data-display/avatar.md`
- **派生规则**：气泡表面与阴影继承 Card；头像 20/24/32px 并按 4N 扩展；正文 14/22，时间戳 12/20。
- **confirmed（2026-12-19）**：最大宽度 `min(80%, 520px)`；圆角 8px、无尖角、按发送方左右对齐。

### command-palette

- **来源**：`design/component----feedback/dialog.md`、`design/component---data-entry/input.md`、`design/component---data-entry/select.md`、`design/component---navigation/dropdown.md`
- **派生规则**：遮罩与层级继承 Dialog；搜索区继承 Input；命令项高度 40px（LG 控件高度，已确认），选中/悬停继承列表选项；关闭后恢复焦点。

### container

- **来源**：`design/component---data-display/card.md`、`design/design-language/layout.md`
- **派生规则**：内容内边距默认 12px，表面使用 Card 背景与圆角；不定义固定页面宽度。
- **confirmed（2026-12-19）**：`--ud-container-max-width: 1200px`，可由调用方覆盖。

### divider

- **来源**：`design/design-language/style.md`、`design/design-language/color.md`
- **派生规则**：水平/垂直分割线宽度使用 `--ud-border-width`；短分割线 16px 使用 spacing Token；文字使用 12/20 次级文字。
- **confirmed（2026-12-19）**：上下间距 16px、文字两侧间距 12px。

### dock

- **来源**：`design/component---navigation/navigation-menu.md`、`design/component---data-entry/button/button_icon.md`、`design/component---data-display/avatar.md`
- **派生规则**：图标按钮继承 Button Icon；容器使用表面背景与大圆角；选中态使用品牌色；触控区域不小于 44px。
- **confirmed（2026-12-19）**：项高度 48px、图标 24px、阴影 S3。

### indicator

- **来源**：`design/component---data-display/badge.md`
- **派生规则**：圆点 6/8/10px 三档；语义色继承 Badge；需要描边时使用 2px 白色/表面色描边。

### input-chips

- **来源**：`design/component---data-entry/input.md`、`design/component---data-display/tag.md`
- **派生规则**：外层高度 28/32/40px、边框/焦点/错误/禁用继承 Input；Chip 继承 Tag 的 4px 圆角与标签色板；Chip 间距 4px。

### input-mask

- **来源**：`design/component---data-entry/input.md`
- **派生规则**：视觉完全继承 Input；掩码格式只影响内容处理，不新增尺寸和颜色。

### keyboard-key

- **来源**：`design/component---data-display/tag.md`、`design/design-language/font.md`、`design/component---data-entry/button/button_basic.md`
- **派生规则**：外框 4px 圆角、卡片边框色、浅色背景；默认高度 24px，小号 20px；字号使用 caption / label 档。
- **confirmed（2026-12-19）**：小号高度 20px、键帽底部偏移 1px。

### knob

- **来源**：`design/component---data-entry/slider.md`、`design/component---data-entry/input.md`
- **派生规则**：Normal / Hover / Active / Disabled / Readonly 状态继承 Slider；进度使用品牌色，轨道使用中性色；聚焦态使用统一 focus ring。
- **confirmed（2026-12-19）**：默认尺寸 80px，135° 起绘制 270° 弧。

### listbox

- **来源**：`design/component---data-entry/select.md`、`design/component---navigation/dropdown.md`
- **派生规则**：选项最小高度 32px、圆角 4px；菜单背景 surface、边框卡片色；选中/禁用/激活态继承 Select 选项。
- **confirmed（2026-12-19）**：默认宽度 240px、最大高度 246px。

### mockup

- **来源**：`design/component---data-display/card.md`、`design/design-language/font.md`
- **派生规则**：外框圆角与阴影继承 Card；标题 14/22 Medium；内容面使用表面背景。
- **confirmed（2026-12-19）**：默认宽度 280px、屏幕高度 240/480px、保留窗口控制点装饰。

### order-list

- **来源**：`design/component---data-display/table.md`、`design/component---data-display/card.md`
- **派生规则**：行内边距与拖拽透明度继承 Table；列表表面继承 Card；拖拽手柄使用中性图标色。
- **confirmed（2026-12-19）**：最小行高 48px，拖拽经过时使用品牌描边 + 浅品牌背景。

### otp-input

- **来源**：`design/component---data-entry/input.md`
- **派生规则**：输入格高度 28/32/40px、圆角 6px；边框、焦点、错误、禁用态继承 Input；格子间距 8px。

### splitter

- **来源**：`design/component---navigation/scroll-bar.md`、`design/design-language/layout.md`、`design/component---data-entry/button/button_icon.md`
- **派生规则**：只负责布局与拖拽交互，不新增面板表面；分隔线使用 `--ud-border-width` 与分割色，悬停/聚焦/拖拽时使用品牌色；热区不影响可视线宽；折叠按钮继承图标按钮的圆形表面与焦点态。
- **confirmed（2026-12-19）**：拖拽热区 12px、激活线宽 2px；支持多面板、嵌套、折叠、最小/最大尺寸与键盘调整。

### password-indicator

- **来源**：`design/component----feedback/progress.md`、`design/component---data-entry/input.md`、`design/component----feedback/notice.md`
- **派生规则**：强度条高度 4px、全圆角、段间距 4px；weak/fair/strong/very-strong 映射 danger/warning/brand/success；提示文字 12/20。

### qr-code

- **来源**：`design/component---data-display/placeholder.md`、`design/component---data-display/card.md`
- **派生规则**：内容区使用高对比表面背景，圆角继承 Card（6px）；空态使用占位灰色。
- **confirmed（2026-12-19）**：默认尺寸 160px、静区 margin 4 模块。

### rich-text-editor

- **来源**：`design/component---data-entry/input.md`、`design/component---data-entry/form.md`、`design/component---data-entry/button/button_icon.md`
- **派生规则**：编辑区边框/焦点/错误/禁用继承 Input；工具栏按钮继承 Button Icon；工具栏与内容区使用 1px 分割线；正文 14/22。
- **confirmed（2026-12-19）**：默认最小高度 160px、工具栏内边距 8/12px。

### scroll-top

- **来源**：`design/component---data-entry/button/button_float.md`、`design/component---data-entry/button/button_icon.md`
- **派生规则**：全圆角悬浮按钮；默认尺寸使用控件 LG 40px；图标 20px；悬停/按下/聚焦继承 Button。
- **confirmed（2026-12-19）**：距视口右侧/底部默认偏移 32px。

### select-button

- **来源**：`design/component---data-entry/select.md`、`design/component---data-entry/button/button_basic.md`、`design/component---data-entry/radio.md`
- **派生规则**：触发框 28/32/40px 高度，边框与圆角继承 Select；选中项继承按钮型 Radio 的选中逻辑；下拉菜单继承 Select。
- **confirmed（2026-12-19）**：图文间距 4px，不设按钮最小宽度。

### signature-pad

- **来源**：`design/component---data-entry/input.md`、`design/component---data-entry/upload.md`
- **派生规则**：画布边框、焦点、错误、禁用态继承 Input；背景使用 surface；操作按钮继承 Button。
- **confirmed（2026-12-19）**：默认高度 180px、笔迹粗细 2px、操作按钮位于右上角。

### speed-dial

- **来源**：`design/component---data-entry/button/button_float.md`、`design/component---navigation/dropdown.md`、`design/component---data-display/tooltip.md`
- **派生规则**：主按钮继承浮动按钮的全圆角；动作按钮继承圆形图标按钮；动作之间 8px 间距；动作提示使用 Tooltip。
- **confirmed（2026-12-19）**：默认向上展开、视口偏移 16px、使用 fast 动效。

### stack

- **来源**：`design/design-language/layout.md`、`design/component---data-display/card.md`
- **派生规则**：只负责布局，不引入背景/边框/颜色；间距使用 `--ud-space-*`；子项对齐与换行交给 CSS 布局。

### swap

- **来源**：`design/design-language/animation.md`、`design/component---data-entry/button/button_icon.md`
- **派生规则**：容器无视觉样式；切换动画使用现有 motion Token；内部按钮遵循 Button Icon。
- **confirmed（2026-12-19）**：即时切换，不添加过渡动画。

### toggle-button

- **来源**：`design/component---data-entry/button/button_basic.md`、`design/component---data-entry/radio.md`
- **派生规则**：未选中继承 Button Secondary；选中继承 Button Primary/Secondary-Primary 品牌逻辑；禁用与焦点继承 Button；圆角 6px。

### tour

- **来源**：`design/component---data-display/popover.md`、`design/component----feedback/dialog.md`、`design/component---data-entry/button/button_basic.md`、`design/component---navigation/steps.md`
- **派生规则**：引导气泡继承 Popover；遮罩继承 Dialog；操作按钮继承 Button；步骤状态继承 Steps；标题 14/22 Medium，正文 14/22 Regular。
- **confirmed（2026-12-19）**：默认宽度 320px、目标偏移 12px、高亮使用品牌描边。

### tree

- **来源**：`design/component---data-entry/tree-select.md`、`design/component---data-entry/checkbox.md`、`design/component---data-entry/select.md`
- **派生规则**：节点行高不小于 32px，展开/缩进/选中继承 TreeSelect；多选框 16px、圆角 4px、文字间距 8px；禁用节点使用禁用文字色。

### virtual-scroller

- **来源**：`design/component---navigation/scroll-bar.md`、`design/component---data-display/table.md`
- **派生规则**：不定义独立视觉；滚动条继承 ScrollBar，表格行高继承 Table；加载占位继承 Empty/Spin。
- **confirmed（2026-12-19）**：默认高度 300px、overscan 3。

### watermark

- **来源**：`design/design-language/color.md`、`design/design-language/font.md`、`design/component---data-display/table.md`
- **派生规则**：中性色文字叠加，字号使用辅助档；不参与交互、不接收焦点；内容密度遵循 4N 间距。
- **confirmed（2026-12-19）**：透明度 10%、旋转 -22°、重复间距 120px。

### popconfirm

- **来源**：`design/component---data-display/popover.md`、`design/component----feedback/dialog.md`、`design/component---data-entry/button/button_basic.md`
- **派生规则**：确认气泡继承 Popover 的表面、圆角、箭头与浮层层级；判断图标使用预警色；标题 14/22 Medium、说明 12/20 Secondary；操作区复用 Button，按钮右对齐；默认点击触发。
- **inferred**：气泡宽度沿用 Popover 推荐宽度，确认/取消文案默认使用全局 locale 的“确定/取消”。

### result

- **来源**：`design/component---data-display/empty.md`、`design/design-language/font.md`、`design/design-language/color.md`
- **派生规则**：居中结果布局，状态图标使用语义色；标题使用 H1 24/36 Medium，副标题 14/22 Secondary，正文最大宽度 560px；状态码使用 56px 数字图标；内容区最大宽度 720px，操作区顶部间距 24px。
- **inferred**：状态图标 64px 容器、56px 图形，结果状态码 404/403/500。

### segmented

- **来源**：`design/component---data-entry/radio.md`、`design/component---data-entry/button/button_basic.md`、`design/design-language/style.md`
- **派生规则**：分段控件使用填充次级背景作为轨道，选中项使用 surface 背景与 S1 阴影；圆角继承控件 S 档；选中文字使用主文字色与 Medium 字重；禁用态继承控件禁用规则；支持键盘方向键与 Home/End 切换。
- **inferred**：轨道内边距 2px、项间距 2px，控件高度 28/32/40px 对应 SM/MD/LG。

### statistic

- **来源**：`design/design-language/font.md`、`design/design-language/color.md`、`design/component---data-display/card.md`
- **派生规则**：标题使用 14/22 Secondary；数值使用 H1 24/36 Semibold 与等宽数字；前缀/后缀使用 14/22 Secondary；组件间距使用 4N Token；数值支持千分位、精度和自定义格式化。
- **inferred**：标题与数值间距 4px，前缀/数值/后缀基线对齐。

### affix

- **来源**：`design/design-language/layout.md`、`design/component---data-display/container.md`、`design/design-language/style.md`
- **派生规则**：不定义独立视觉；固定态使用 `position: fixed` 并保持原占位高度，宽度继承原元素；层级默认使用 `--ud-z-sticky` 的 100；支持 `offsetTop`、`offsetBottom`、自定义目标容器与 `zIndex`。
- **inferred**：占位高度取固定前元素高度，滚动/窗口尺寸变化时重新计算位置。

### typography

- **来源**：`design/design-language/font.md`、`design/design-language/color.md`、`design/component---data-display/card.md`
- **派生规则**：标题使用 H1–H5 字号/行高/字重 Token；正文继承 `body` 14/22；标题、正文、链接共享语义色、禁用态、强调、斜体、下划线、删除线、代码、标记与键盘样式；复制按钮继承次级图标交互。
- **inferred**：Title 使用对应 H1–H5 字重 Token；段落底部间距 12px（`--ud-space-3`）；单行省略使用 ellipsis，多行省略使用 `--ud-typography-clamp` 变量。

### mentions

- **来源**：`design/component---data-entry/input.md`、`design/component---data-entry/select.md`、`design/component---data-entry/auto-complete.md`
- **派生规则**：多行输入继承 InputArea 的边框、圆角、焦点、错误和禁用态；候选列表继承 Select 菜单的表面、圆角、阴影和最大高度；触发前缀默认 `@`，支持自定义前缀与分隔符；候选支持过滤、禁用项、键盘上下移动/Enter 选择/Escape 关闭。
- **inferred**：候选菜单宽度跟随输入框宽度，最大高度 246px；菜单项高度由 4N 行高推导。

### grid

- **来源**：`design/responsive-design/responsive-design-guidelines.md`、`design/design-language/layout.md`
- **派生规则**：只负责布局，不引入颜色、边框或背景；采用 antd 兼容的 24 列栅格与 `xs/sm/md/lg/xl/xxl` 断点（576/768/992/1200/1600px）；间距以 `gutter` 控制，列内边距由行间距变量推导；响应式规则由纯 CSS 媒体查询表达。
- **confirmed（2026-12-20）**：数字 `gutter` 仅设置水平间距，数组为 `[水平, 垂直]`；`xs` 仅在小于 576px 生效，其余断点向上级联；`span: 0` 隐藏列。

## 已确认的推导项（confirmed，2026-12-19）

以下项目已于 2026-12-19 通过选项确认；它们仍属于推导基线，不是 Universe Design 的原始规范。

| 组件 | 已确认值 |
| --- | --- |
| BottomTabs | 容器高度 56px；徽标高度 14px |
| Carousel | 默认高度 240px；自动播放间隔 4000ms |
| ChatBubble | 最大宽度 `min(80%, 520px)`；圆角 8px、无尖角、按发送方左右对齐 |
| CommandPalette | 命令项高度 40px（LG 控件高度） |
| Container | 默认最大宽度 1200px |
| Divider | 上下间距 16px、文字两侧间距 12px |
| Dock | 项高度 48px、图标 24px、阴影 S3 |
| KeyboardKey | 小号高度 20px、键帽底部偏移 1px |
| Knob | 默认尺寸 80px，135° 起绘制 270° 弧 |
| Listbox | 默认宽度 240px、最大高度 246px |
| Mockup | 默认宽度 280px、屏幕高度 240/480px、保留控制点 |
| OrderList | 最小行高 48px，拖拽经过使用品牌描边 + 浅品牌背景 |
| Splitter | 拖拽热区 12px、激活线宽 2px；支持多面板、嵌套、折叠与受控尺寸 |
| QrCode | 默认尺寸 160px、静区 margin 4 模块 |
| RichTextEditor | 默认最小高度 160px、工具栏内边距 8/12px |
| ScrollTop | 距视口右侧/底部默认偏移 32px |
| SelectButton | 图文间距 4px，不设按钮最小宽度 |
| SignaturePad | 默认高度 180px、笔迹粗细 2px、操作按钮右上角 |
| SpeedDial | 默认向上、偏移 16px、fast 动效 |
| Swap | 即时切换，无过渡动画 |
| Tour | 宽度 320px、目标偏移 12px、高亮品牌描边 |
| VirtualScroller | 默认高度 300px、overscan 3 |
| Watermark | 透明度 10%、旋转 -22°、重复间距 120px |

补充确认：Switch 小号 loading 图标直径 7px；Tag 非 `md` 头像标签不额外推断内边距。完整图面测量记录见 [measured-values.md](measured-values.md)。

## 维护规则

- 新增无独立规范组件时，先在本文件补充来源与推导等级。
- 发现原始规范或设计图与推导冲突时，更新本文件并标注 `specified` / `measured` / `confirmed` / `inferred`。
- 已确认的推导项标为 `confirmed`；未确认内容仍标为 `inferred`，不应被描述为原始规范。
