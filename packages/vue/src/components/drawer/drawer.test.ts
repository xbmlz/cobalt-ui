// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import Drawer from './Drawer.vue'

afterEach(() => {
  document.body.innerHTML = ''
})

function mountDrawer(props: Record<string, unknown> = {}) {
  return mount(Drawer, {
    props: {
      title: '筛选',
      ...props,
    },
    slots: {
      default: '<p class="content">内容</p>',
    },
  })
}

describe('drawer', () => {
  it('renders the drawer only when open', async () => {
    const wrapper = mountDrawer()
    await nextTick()
    expect(document.body.querySelector('.ud-drawer-root')).toBeNull()

    await wrapper.setProps({ open: true })
    await nextTick()
    await nextTick()
    expect(document.body.querySelector('.ud-drawer-root')).toBeTruthy()
    expect(document.body.querySelector('.content')?.textContent).toBe('内容')
  })

  it('closes from the mask click', async () => {
    const wrapper = mountDrawer({ open: true })
    await nextTick()
    await nextTick()
    document.body.querySelector<HTMLElement>('.ud-drawer-mask')!.click()
    await nextTick()
    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false])
  })

  it('closes from the header button', async () => {
    const wrapper = mountDrawer({ open: true })
    await nextTick()
    await nextTick()
    document.body.querySelector<HTMLButtonElement>('.ud-drawer__close')!.click()
    await nextTick()
    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false])
  })
})
