import type { DefaultTheme } from 'vitepress'

export const nav: DefaultTheme.NavItem[] = [
  { text: '指南', link: '/guide/' },
  { text: '组件', link: '/components/' },
]

export const sidebar: DefaultTheme.Sidebar = {
  '/guide/': [
    {
      text: '指南',
      items: [
        { text: '开始', link: '/guide/' },
        { text: '安装', link: '/guide/installation' },
        { text: '主题与 Dark Mode', link: '/guide/theming' },
        { text: '全局配置与国际化', link: '/guide/config' },
        { text: '组件 Token 参考', link: '/guide/component-tokens' },
      ],
    },
  ],
  '/components/': [
    {
      text: '基础',
      items: [
        { text: 'Icon 图标', link: '/components/icon' },
        { text: 'Divider 分割线', link: '/components/divider' },
        { text: 'Container 容器', link: '/components/container' },
        { text: 'Stack 堆叠', link: '/components/stack' },
        { text: 'KeyboardKey 键盘按键', link: '/components/keyboard-key' },
        { text: 'ScrollTop 回到顶部', link: '/components/scroll-top' },
        { text: 'QrCode 二维码', link: '/components/qr-code' },
        { text: 'Watermark 水印', link: '/components/watermark' },
      ],
    },
    {
      text: '数据录入',
      items: [
        { text: 'Button 按钮', link: '/components/button' },
        { text: 'Input 输入框', link: '/components/input' },
        { text: 'Form 表单', link: '/components/form' },
        { text: 'DatePicker 日期选择器', link: '/components/date-picker' },
        { text: 'TimePicker 时间选择器', link: '/components/time-picker' },
        { text: 'Select 选择器', link: '/components/select' },
        { text: 'Cascader 级联选择', link: '/components/cascader' },
        { text: 'TreeSelect 树选择', link: '/components/tree-select' },
        { text: 'Transfer 穿梭框', link: '/components/transfer' },
        { text: 'Checkbox 多选框', link: '/components/checkbox' },
        { text: 'Radio 单选框', link: '/components/radio' },
        { text: 'Switch 开关', link: '/components/switch' },
        { text: 'Slider 滑块', link: '/components/slider' },
        { text: 'Rate 评分', link: '/components/rate' },
        { text: 'Stepper 步进器', link: '/components/stepper' },
        { text: 'Upload 上传', link: '/components/upload' },
        { text: 'ColorPicker 颜色选择器', link: '/components/color-picker' },
      ],
    },
    {
      text: '数据显示',
      items: [
        { text: 'Avatar 头像', link: '/components/avatar' },
        { text: 'Timeline 时间轴', link: '/components/timeline' },
        { text: 'Card 卡片', link: '/components/card' },
        { text: 'Tabs 标签页', link: '/components/tabs' },
        { text: 'Tag 标签', link: '/components/tag' },
        { text: 'Table 表格', link: '/components/table' },
        { text: 'Badge 徽标', link: '/components/badge' },
        { text: 'Tooltip 文字提示', link: '/components/tooltip' },
        { text: 'Popover 气泡卡片', link: '/components/popover' },
        { text: 'Collapse 折叠面板', link: '/components/collapse' },
        { text: 'Empty 空状态', link: '/components/empty' },
        { text: 'Placeholder 占位符', link: '/components/placeholder' },
        { text: 'ImageViewer 图片预览', link: '/components/image-viewer' },
      ],
    },
    {
      text: '导航',
      items: [
        { text: 'Anchor 锚点', link: '/components/anchor' },
        { text: 'NavigationMenu 导航菜单', link: '/components/navigation-menu' },
        { text: 'ScrollBar 滚动条', link: '/components/scroll-bar' },
        { text: 'Steps 步骤条', link: '/components/steps' },
        { text: 'Pagination 分页', link: '/components/pagination' },
        { text: 'Breadcrumb 面包屑', link: '/components/breadcrumb' },
        { text: 'Dropdown 下拉菜单', link: '/components/dropdown' },
      ],
    },
    {
      text: '反馈',
      items: [
        { text: 'Dialog 对话框', link: '/components/dialog' },
        { text: 'Drawer 抽屉', link: '/components/drawer' },
        { text: 'Notice 常驻提示', link: '/components/notice' },
        { text: 'Notification 通知提醒框', link: '/components/notification' },
        { text: 'Progress 进度条', link: '/components/progress' },
        { text: 'Toast 全局提示', link: '/components/toast' },
        { text: 'Spin 加载中', link: '/components/spin' },
        { text: 'Skeleton 骨架屏', link: '/components/skeleton' },
      ],
    },
  ],
}
