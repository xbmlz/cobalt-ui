// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import ImageViewer from './ImageViewer.vue'

afterEach(() => {
  document.body.innerHTML = ''
})

function mountViewer(props: Record<string, unknown> = {}) {
  return mount(ImageViewer, {
    props: {
      images: ['/a.png', '/b.png'],
      ...props,
    },
  })
}

describe('image viewer', () => {
  it('renders the dialog only when visible', async () => {
    const wrapper = mountViewer({ modelValue: false })
    await nextTick()
    expect(document.body.querySelector('[role="dialog"]')).toBeNull()

    await wrapper.setProps({ modelValue: true })
    await nextTick()
    await nextTick()
    expect(document.body.querySelector('[role="dialog"]')).toBeTruthy()
    expect(document.body.querySelector('.ud-imageviewer')).toBeTruthy()
  })

  it('requests closing from the dialog header button', async () => {
    const wrapper = mountViewer({ modelValue: true, mode: 'dialog' })
    await nextTick()
    await nextTick()
    const close = document.body.querySelector<HTMLButtonElement>('.ud-imageviewer__header-close')
    expect(close).toBeTruthy()
    close!.click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([false])
  })

  it('omits the header close button in overlay mode', async () => {
    mountViewer({ modelValue: true, mode: 'overlay' })
    await nextTick()
    await nextTick()
    expect(document.body.querySelector('.ud-imageviewer__header-close')).toBeNull()
  })
})
