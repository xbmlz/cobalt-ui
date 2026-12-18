// @vitest-environment jsdom
import type { ProLayoutMenuItem } from './types'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import ProLayout from './ProLayout.vue'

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
  { key: 'settings', label: '系统设置', disabled: true },
]

function menuButton(wrapper: ReturnType<typeof mount>, label: string) {
  return wrapper.findAll('.ud-pro-layout-menu__link').find(button => button.text().trim() === label)!
}

describe('pro-layout', () => {
  it('renders side navigation, selected branch and breadcrumbs', async () => {
    const wrapper = mount(ProLayout, {
      props: {
        title: 'Universe',
        subtitle: 'Admin',
        menuItems,
        selectedKey: 'members-list',
      },
      slots: {
        default: '<div class="page-content">内容</div>',
      },
    })

    expect(wrapper.classes()).toContain('ud-pro-layout--side')
    expect(wrapper.find('.ud-pro-layout__sider').exists()).toBe(true)
    expect(wrapper.find('.ud-pro-layout__title').text()).toBe('Universe')
    expect(wrapper.find('.ud-pro-layout__breadcrumb').text()).toContain('成员管理')
    expect(wrapper.find('.ud-pro-layout__breadcrumb').text()).toContain('成员列表')
    expect(wrapper.find('.page-content').text()).toBe('内容')

    await menuButton(wrapper, '角色权限').trigger('click')
    expect(wrapper.emitted('update:selectedKey')?.at(-1)).toEqual(['members-roles'])
    expect(wrapper.emitted('menuClick')?.at(-1)?.[0]).toBe('members-roles')
  })

  it('toggles the sider and nested menu branches', async () => {
    const wrapper = mount(ProLayout, {
      props: { menuItems },
    })
    await menuButton(wrapper, '成员管理').trigger('click')
    await nextTick()
    expect(menuButton(wrapper, '成员列表').exists()).toBe(true)

    await menuButton(wrapper, '成员管理').trigger('click')
    await nextTick()
    expect(wrapper.findAll('.ud-pro-layout-menu__link').some(button => button.text().trim() === '成员列表')).toBe(false)

    const collapse = wrapper.find('.ud-pro-layout__collapse')
    await collapse.trigger('click')
    await nextTick()
    expect(wrapper.emitted('update:collapsed')?.at(-1)).toEqual([true])
    expect(wrapper.emitted('collapse')?.at(-1)).toEqual([true])
    expect(wrapper.classes()).toContain('ud-pro-layout--collapsed')
    expect(wrapper.findAll('.ud-pro-layout-menu__fallback').map(item => item.text())).toEqual(['工', '成', '系'])
  })

  it('does not select disabled items', async () => {
    const wrapper = mount(ProLayout, {
      props: { menuItems },
    })
    await menuButton(wrapper, '系统设置').trigger('click')
    expect(wrapper.emitted('update:selectedKey')).toBeUndefined()
    expect(wrapper.emitted('menuClick')).toBeUndefined()
  })

  it('supports top layout and custom slots', () => {
    const wrapper = mount(ProLayout, {
      props: {
        title: 'Universe',
        menuItems,
        selectedKey: 'dashboard',
        layout: 'top',
        footer: true,
        breadcrumb: [
          { key: 'home', title: '首页', href: '/' },
          { key: 'dashboard', title: '工作台' },
        ],
      },
      slots: {
        'logo': '<span class="custom-logo">U</span>',
        'header-extra': '<span class="header-user">林安</span>',
        'footer': '<span class="custom-footer">页脚</span>',
      },
    })

    expect(wrapper.classes()).toContain('ud-pro-layout--top')
    expect(wrapper.find('.ud-pro-layout__sider').exists()).toBe(false)
    expect(wrapper.find('.ud-pro-layout__header--top').exists()).toBe(true)
    expect(wrapper.find('.ud-pro-layout-menu--horizontal').exists()).toBe(true)
    expect(wrapper.find('.custom-logo').text()).toBe('U')
    expect(wrapper.find('.header-user').text()).toBe('林安')
    expect(wrapper.find('.custom-footer').text()).toBe('页脚')
    expect(wrapper.find('.ud-pro-layout__breadcrumb--top').text()).toContain('首页')

    const second = mount(ProLayout, {
      props: { menuItems, showBreadcrumb: false },
    })
    expect(second.find('.ud-pro-layout__breadcrumb').exists()).toBe(false)
  })
})
