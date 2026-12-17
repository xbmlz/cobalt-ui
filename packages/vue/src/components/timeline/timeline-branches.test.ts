// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, h, inject, nextTick } from 'vue'
import { TIMELINE_KEY } from './context'
import Timeline from './Timeline.vue'
import TimelineItem from './TimelineItem.vue'

const mounted: Array<{ unmount: () => void }> = []

afterEach(() => {
  while (mounted.length)
    mounted.pop()?.unmount()
  document.body.innerHTML = ''
})

describe('timeline branches', () => {
  it('exposes spacing through the timeline context', () => {
    const Probe = defineComponent({
      setup() {
        const timeline = inject(TIMELINE_KEY)!
        return () => h('span', { class: 'spacing-probe' }, timeline.spacing.value)
      },
    })
    const wrapper = mount(Timeline, {
      props: { spacing: 'loose' },
      slots: {
        default: () => h(Probe),
      },
    })
    mounted.push(wrapper)
    expect(wrapper.find('.spacing-probe').text()).toBe('loose')
  })

  it('guards expand and collapse handlers while loading or already requested', async () => {
    const wrapper = mount(Timeline, {
      props: {
        collapseTail: 1,
        collapseLoading: true,
      },
      slots: {
        default: () => [
          h(TimelineItem, { title: '一' }),
          h(TimelineItem, { title: '二' }),
        ],
      },
    })
    mounted.push(wrapper)
    await nextTick()
    const vm = wrapper.vm as unknown as {
      onExpandClick: () => void
      onCollapseClick: () => void
    }
    vm.onExpandClick()
    expect(wrapper.emitted('expand')).toBeUndefined()

    await wrapper.setProps({ collapseLoading: false })
    vm.onExpandClick()
    vm.onExpandClick()
    expect(wrapper.emitted('expand')).toHaveLength(1)
    await nextTick()
    await nextTick()
    expect(wrapper.findAll('.ud-timeline__item')).toHaveLength(2)

    await wrapper.setProps({ collapseLoading: true })
    vm.onCollapseClick()
    expect(wrapper.emitted('collapse')).toBeUndefined()
    await wrapper.setProps({ collapseLoading: false })
    vm.onCollapseClick()
    await nextTick()
    expect(wrapper.emitted('collapse')).toHaveLength(1)
    expect(wrapper.findAll('.ud-timeline__item')).toHaveLength(1)
  })
})
