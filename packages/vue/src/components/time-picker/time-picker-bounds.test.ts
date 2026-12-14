// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import TimePicker from './TimePicker.vue'

afterEach(() => {
  document.body.innerHTML = ''
})

async function openPicker(props: Record<string, unknown>) {
  const wrapper = mount(TimePicker, {
    props: {
      modelValue: '12:00',
      ...props,
    },
  })
  ;(wrapper.vm as unknown as { open: () => void }).open()
  await nextTick()
  await nextTick()
  return wrapper
}

function option(label: string) {
  return Array.from(document.body.querySelectorAll<HTMLElement>('.ud-time-picker__option'))
    .find(item => item.textContent?.trim() === label)
}

describe('time picker bounds', () => {
  it('disables options before min and after max', async () => {
    await openPicker({ min: '09:00', max: '18:00' })
    expect(option('08:45')?.classList.contains('is-disabled')).toBe(true)
    expect(option('09:00')?.classList.contains('is-disabled')).toBe(false)
    expect(option('18:00')?.classList.contains('is-disabled')).toBe(false)
    expect(option('18:15')?.classList.contains('is-disabled')).toBe(true)
  })
})
