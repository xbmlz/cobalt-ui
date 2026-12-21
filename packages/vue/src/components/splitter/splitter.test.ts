// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, Fragment, h, nextTick, shallowRef } from 'vue'
import Splitter from './Splitter.vue'
import SplitterPanel from './SplitterPanel.vue'

const mounted: Array<{ unmount: () => void }> = []

afterEach(() => {
  while (mounted.length)
    mounted.pop()?.unmount()
  document.body.innerHTML = ''
  vi.restoreAllMocks()
})

function mountSplitter(
  panels: Array<Record<string, unknown>> = [{}, {}],
  props: Record<string, unknown> = {},
) {
  const wrapper = mount(Splitter, {
    props,
    slots: {
      default: () => h(Fragment, panels.map((panel, index) =>
        h(SplitterPanel, { key: index, ...panel }, {
          default: () => `Panel ${index + 1}`,
        }),
      )),
    },
    attachTo: document.body,
  })
  mounted.push(wrapper)
  return wrapper
}

function panelElements(wrapper: ReturnType<typeof mountSplitter>) {
  return wrapper.findAll('.ud-splitter__panel').map(panel => panel.element as HTMLElement)
}

function flexGrows(wrapper: ReturnType<typeof mountSplitter>) {
  return panelElements(wrapper).map(panel => panel.style.flexGrow)
}

function mockRootRect(wrapper: ReturnType<typeof mountSplitter>, width = 1012, height = 512) {
  return vi.spyOn(wrapper.element as HTMLElement, 'getBoundingClientRect').mockReturnValue({
    left: 0,
    top: 0,
    width,
    height,
    right: width,
    bottom: height,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  } as DOMRect)
}

describe('splitter', () => {
  it('renders multiple panels, handles, and accessible separator metadata', () => {
    const wrapper = mountSplitter(
      [
        { defaultSize: 30 },
        { defaultSize: 70 },
      ],
      { label: 'Editor width' },
    )

    expect(panelElements(wrapper)).toHaveLength(2)
    expect(flexGrows(wrapper)).toEqual(['30', '70'])
    expect(wrapper.text()).toContain('Panel 1')
    expect(wrapper.text()).toContain('Panel 2')
    const handle = wrapper.find('[role="separator"]')
    expect(handle.attributes('aria-label')).toBe('Editor width')
    expect(handle.attributes('aria-orientation')).toBe('vertical')
    expect(handle.attributes('aria-valuenow')).toBe('30')
    expect(handle.attributes('tabindex')).toBe('0')
  })

  it('initializes equal sizes or distributes remaining space from defaultSize', async () => {
    const equal = mountSplitter([{}, {}, {}])
    expect(flexGrows(equal)).toEqual(['33.33', '33.33', '33.33'])

    const partial = mountSplitter([
      { defaultSize: '20%' },
      {},
      {},
    ])
    expect(flexGrows(partial)).toEqual(['20', '40', '40'])

    const rectSpy = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      width: 1012,
      height: 512,
      right: 1012,
      bottom: 512,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    } as DOMRect)
    const pixel = mountSplitter([
      { size: '300px' },
      {},
    ])
    await nextTick()
    expect(flexGrows(pixel)).toEqual(['30', '70'])
    rectSpy.mockRestore()
    pixel.unmount()
  })

  it('resizes with pointer drag and emits resize lifecycle events', async () => {
    const wrapper = mountSplitter([
      { defaultSize: 30 },
      { defaultSize: 70 },
    ])
    const root = wrapper.element as HTMLElement
    vi.spyOn(root, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      width: 1012,
      height: 512,
      right: 1012,
      bottom: 512,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    } as DOMRect)
    const handle = wrapper.find('[role="separator"]')

    await handle.trigger('pointerdown', { button: 0, clientX: 100 })
    expect(wrapper.emitted('resizeStart')?.at(-1)?.[0]).toEqual([30, 70])

    window.dispatchEvent(new MouseEvent('pointermove', { clientX: 300 }))
    await nextTick()
    expect(wrapper.emitted('update:sizes')?.at(-1)?.[0]).toEqual([50, 50])
    expect(wrapper.emitted('resize')?.at(-1)?.[0]).toEqual([50, 50])
    expect(flexGrows(wrapper)).toEqual(['50', '50'])
    expect(wrapper.classes()).toContain('ud-splitter--resizing')

    window.dispatchEvent(new MouseEvent('pointerup'))
    await nextTick()
    expect(wrapper.emitted('resizeEnd')?.at(-1)?.[0]).toEqual([50, 50])
    expect(wrapper.classes()).not.toContain('ud-splitter--resizing')
  })

  it('enforces panel min/max constraints during drag and keyboard resize', async () => {
    const wrapper = mountSplitter([
      { defaultSize: 50, min: 20, max: 60 },
      { defaultSize: 50, min: 10, max: 80 },
    ])
    const root = wrapper.element as HTMLElement
    vi.spyOn(root, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      width: 1012,
      height: 512,
      right: 1012,
      bottom: 512,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    } as DOMRect)
    const handle = wrapper.find('[role="separator"]')

    await handle.trigger('pointerdown', { button: 0, clientX: 100 })
    window.dispatchEvent(new MouseEvent('pointermove', { clientX: 900 }))
    await nextTick()
    expect(wrapper.emitted('update:sizes')?.at(-1)?.[0]).toEqual([60, 40])
    window.dispatchEvent(new MouseEvent('pointerup'))
    await nextTick()

    await handle.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:sizes')?.at(-1)?.[0]).toEqual([60, 40])
    await handle.trigger('keydown', { key: 'ArrowLeft' })
    expect(wrapper.emitted('update:sizes')?.at(-1)?.[0]).toEqual([59, 41])
    await handle.trigger('keydown', { key: 'Home' })
    expect(wrapper.emitted('update:sizes')?.at(-1)?.[0]).toEqual([20, 80])
    await handle.trigger('keydown', { key: 'End' })
    expect(wrapper.emitted('update:sizes')?.at(-1)?.[0]).toEqual([60, 40])
  })

  it('supports vertical layout, custom steps, and controlled sizes', async () => {
    const vertical = mountSplitter(
      [
        { defaultSize: 50 },
        { defaultSize: 50 },
      ],
      {
        layout: 'vertical',
        step: 5,
        sizes: [50, 50],
      },
    )
    expect(vertical.classes()).toContain('ud-splitter--vertical')
    const handle = vertical.find('[role="separator"]')
    expect(handle.attributes('aria-orientation')).toBe('horizontal')
    await handle.trigger('keydown', { key: 'ArrowDown' })
    expect(vertical.emitted('update:sizes')?.at(-1)?.[0]).toEqual([55, 45])
    expect(flexGrows(vertical)).toEqual(['50', '50'])

    await vertical.setProps({
      sizes: [30, 70],
    })
    expect(flexGrows(vertical)).toEqual(['30', '70'])
  })

  it('renders collapse controls, collapses and expands panels, and responds to double-click', async () => {
    const wrapper = mountSplitter([
      { defaultSize: 30, collapsible: true },
      { defaultSize: 70 },
    ])
    const handle = wrapper.find('[role="separator"]')
    const collapse = handle.find('.ud-splitter__collapse--end')
    expect(collapse.exists()).toBe(true)
    expect(handle.findAll('.ud-splitter__collapse')).toHaveLength(1)
    expect(collapse.attributes('aria-label')).toBe('Collapse panel')

    await collapse.trigger('click')
    expect(wrapper.emitted('collapse')?.at(-1)).toEqual([0, true])
    expect(flexGrows(wrapper)).toEqual(['0', '100'])
    expect(panelElements(wrapper)[0]!.classList.contains('is-collapsed')).toBe(true)
    expect(handle.find('.ud-splitter__collapse--end').attributes('aria-label')).toBe('Expand panel')

    await handle.find('.ud-splitter__collapse--end').trigger('click')
    expect(wrapper.emitted('collapse')?.at(-1)).toEqual([0, false])
    expect(flexGrows(wrapper)).toEqual(['30', '70'])

    await handle.trigger('dblclick')
    expect(wrapper.emitted('collapse')?.at(-1)).toEqual([0, true])
    expect(flexGrows(wrapper)).toEqual(['0', '100'])
  })

  it('supports directional collapsible config and keyboard collapse toggle', async () => {
    const wrapper = mountSplitter([
      { defaultSize: 40 },
      {
        defaultSize: 60,
        collapsible: { start: true },
      },
    ])
    const handle = wrapper.find('[role="separator"]')
    const button = handle.find('.ud-splitter__collapse--start')
    expect(button.exists()).toBe(true)
    expect(handle.findAll('.ud-splitter__collapse')).toHaveLength(1)
    await button.trigger('click')
    expect(flexGrows(wrapper)).toEqual(['100', '0'])
    expect(wrapper.emitted('collapse')?.at(-1)).toEqual([1, true])
    await handle.trigger('keydown', { key: 'Enter' })
    expect(flexGrows(wrapper)).toEqual(['40', '60'])
    expect(wrapper.emitted('collapse')?.at(-1)).toEqual([1, false])
  })

  it('ignores resize when disabled or panel resizable is false', async () => {
    const resizableFalse = mountSplitter([
      { defaultSize: 50, resizable: false },
      { defaultSize: 50 },
    ])
    const handle = resizableFalse.find('[role="separator"]')
    expect(handle.classes()).toContain('is-disabled')
    await handle.trigger('keydown', { key: 'ArrowRight' })
    await handle.trigger('pointerdown', { button: 0, clientX: 0 })
    expect(resizableFalse.emitted('update:sizes')).toBeUndefined()
    expect(resizableFalse.emitted('resizeStart')).toBeUndefined()

    const disabled = mountSplitter(
      [
        { defaultSize: 50, collapsible: true },
        { defaultSize: 50 },
      ],
      { disabled: true },
    )
    expect(disabled.classes()).toContain('ud-splitter--disabled')
    const disabledHandle = disabled.find('[role="separator"]')
    expect(disabledHandle.attributes('tabindex')).toBe('-1')
    expect(disabledHandle.attributes('aria-disabled')).toBe('true')
    await disabledHandle.trigger('keydown', { key: 'ArrowRight' })
    await disabledHandle.find('.ud-splitter__collapse').trigger('click')
    expect(disabled.emitted('update:sizes')).toBeUndefined()
  })

  it('handles dynamic panel updates and nested splitters independently', async () => {
    const count = shallowRef(2)
    const Host = defineComponent({
      setup() {
        return () => h(Splitter, null, {
          default: () => h(Fragment, Array.from({ length: count.value }, (_, index) =>
            h(SplitterPanel, { key: index, defaultSize: 100 / count.value }, {
              default: () => `Item ${index}`,
            }))),
        })
      },
    })
    const host = mount(Host, { attachTo: document.body })
    mounted.push(host)
    expect(host.findAll('.ud-splitter__panel')).toHaveLength(2)
    expect(host.findAll('.ud-splitter__handle')).toHaveLength(1)
    count.value = 3
    await nextTick()
    expect(host.findAll('.ud-splitter__panel')).toHaveLength(3)
    expect(host.findAll('.ud-splitter__handle')).toHaveLength(2)

    const nested = mount(defineComponent({
      components: { Splitter, SplitterPanel },
      setup() {
        return () => h(Splitter, null, {
          default: () => [
            h(SplitterPanel, { defaultSize: 50 }, {
              default: () => h(Splitter, { layout: 'vertical' }, {
                default: () => [
                  h(SplitterPanel, { defaultSize: 30 }, () => 'Top'),
                  h(SplitterPanel, { defaultSize: 70 }, () => 'Bottom'),
                ],
              }),
            }),
            h(SplitterPanel, { defaultSize: 50 }, () => 'Right'),
          ],
        })
      },
    }), { attachTo: document.body })
    mounted.push(nested)
    expect(nested.findAll('.ud-splitter')).toHaveLength(2)
    expect(nested.find('.ud-splitter--vertical').exists()).toBe(true)
    expect(nested.findAll('.ud-splitter__handle')).toHaveLength(2)
  })
})
