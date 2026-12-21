// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import Popconfirm from './Popconfirm.vue'

beforeEach(() => {
  vi.stubGlobal('ResizeObserver', class {
    observe() {}
    unobserve() {}
    disconnect() {}
  })
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

function mountPopconfirm(props: Record<string, unknown> = {}) {
  return mount(Popconfirm, {
    props: {
      title: '确认删除？',
      ...props,
    },
    slots: {
      default: '<button class="trigger">删除</button>',
    },
  })
}

async function openPopconfirm(wrapper: ReturnType<typeof mountPopconfirm>) {
  await wrapper.find('.ud-popover-ref').trigger('click')
  await nextTick()
}

describe('popconfirm', () => {
  it('opens content and confirms', async () => {
    const wrapper = mountPopconfirm({ description: '删除后无法恢复' })
    await openPopconfirm(wrapper)

    expect(document.body.querySelector('.ud-popconfirm__title')?.textContent).toContain('确认删除？')
    expect(document.body.querySelector('.ud-popconfirm__description')?.textContent).toContain('删除后无法恢复')

    const buttons = document.body.querySelectorAll<HTMLButtonElement>('.ud-popover__footer .ud-button')
    expect(buttons).toHaveLength(2)
    buttons[1]!.click()
    await nextTick()

    expect(wrapper.emitted('confirm')).toHaveLength(1)
    expect(document.body.querySelector('.ud-popover')).toBeNull()
  })

  it('cancels and hides the cancel button when showCancel is false', async () => {
    const wrapper = mountPopconfirm()
    await openPopconfirm(wrapper)

    const buttons = document.body.querySelectorAll<HTMLButtonElement>('.ud-popover__footer .ud-button')
    buttons[0]!.click()
    await nextTick()
    expect(wrapper.emitted('cancel')).toHaveLength(1)

    const noCancel = mountPopconfirm({ showCancel: false })
    await openPopconfirm(noCancel)
    expect(document.body.querySelectorAll('.ud-popover__footer .ud-button')).toHaveLength(1)
  })

  it('uses custom button text and supports controlled open', async () => {
    const wrapper = mountPopconfirm({
      okText: '删除',
      cancelText: '保留',
      open: true,
    })
    await nextTick()

    const buttons = document.body.querySelectorAll<HTMLButtonElement>('.ud-popover__footer .ud-button')
    expect(buttons[0]!.textContent).toContain('保留')
    expect(buttons[1]!.textContent).toContain('删除')
    expect(wrapper.props('open')).toBe(true)
  })
})
