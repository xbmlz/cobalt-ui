<script lang="ts">
import type { PropType, VNode } from 'vue'
import type { TimelineDirection, TimelineSpacing } from './types'
import { Down, Up } from '@icon-park/vue-next'
import { computed, defineComponent, Fragment, h, nextTick, onBeforeUnmount, provide, shallowRef, watch } from 'vue'
import { useLocale } from '../../config'
import ParkIcon from '../../internal/park-icon.vue'
import Spin from '../spin/Spin.vue'
import { TIMELINE_KEY } from './context'
import TimelineItem from './TimelineItem.vue'

function countTimelineItems(nodes: VNode[]): number {
  let count = 0
  for (const node of nodes) {
    if (node.type === TimelineItem) {
      count += 1
    }
    else if (node.type === Fragment && Array.isArray(node.children)) {
      count += countTimelineItems(node.children as VNode[])
    }
  }
  return count
}

export default defineComponent({
  name: 'Timeline',
  props: {
    direction: {
      type: String as PropType<TimelineDirection>,
      default: 'right',
    },
    spacing: {
      type: String as PropType<TimelineSpacing>,
      default: 'normal',
    },
    /** Collapse this many trailing nodes behind an expand control. */
    collapseTail: {
      type: Number,
      default: 0,
    },
    /** Prefix before the count. Default label is `已收起 N 个节点`. */
    expandText: {
      type: String,
      default: undefined,
    },
    collapseText: {
      type: String,
      default: undefined,
    },
    /** Shown with a spinner while `collapseLoading` is true. */
    loadingText: {
      type: String,
      default: undefined,
    },
    /** Host-driven loading while folded nodes are being prepared. */
    collapseLoading: {
      type: Boolean,
      default: false,
    },
  },
  emits: {
    expand: () => true,
    collapse: () => true,
  },
  setup(props, { slots, emit }) {
    const locale = useLocale()
    const resolvedCollapseText = computed(() => props.collapseText ?? locale.value.timeline.collapse)
    const resolvedLoadingText = computed(() => props.loadingText ?? locale.value.timeline.loading)

    let seed = 0
    const ids = shallowRef<number[]>([])
    const total = shallowRef(0)
    const expanded = shallowRef(false)
    const expandRequested = shallowRef(false)

    const hiddenCount = computed(() => Math.min(
      Math.max(0, props.collapseTail),
      Math.max(0, total.value - 1),
    ))

    // Figure copy: "N nodes are collected" — same string for normal and hover.
    const expandLabel = computed(() => props.expandText
      ? `${props.expandText} ${locale.value.timeline.count(hiddenCount.value)}`
      : locale.value.timeline.collapsed(hiddenCount.value))

    provide(TIMELINE_KEY, {
      direction: computed(() => props.direction),
      spacing: computed(() => props.spacing),
      ids,
      total,
      expanded,
      collapseTail: computed(() => Math.max(0, props.collapseTail)),
      register() {
        const id = ++seed
        ids.value = [...ids.value, id]
        onBeforeUnmount(() => {
          ids.value = ids.value.filter(item => item !== id)
        })
        const index = computed(() => ids.value.indexOf(id))
        return {
          id,
          index,
          last: computed(() => index.value === total.value - 1),
        }
      },
    })

    function openExpanded() {
      expanded.value = true
      expandRequested.value = false
    }

    function onExpandClick() {
      if (props.collapseLoading || expandRequested.value)
        return
      expandRequested.value = true
      emit('expand')
      // Sync expand when the host does not flip collapseLoading in this turn.
      nextTick(() => {
        if (expandRequested.value && !props.collapseLoading)
          openExpanded()
      })
    }

    function onCollapseClick() {
      if (props.collapseLoading)
        return
      expanded.value = false
      expandRequested.value = false
      emit('collapse')
    }

    watch(() => props.collapseLoading, (loading, was) => {
      if (was && !loading && expandRequested.value)
        openExpanded()
    })

    return () => {
      const children = slots.default?.() ?? []
      total.value = countTimelineItems(children)
      const nodes: VNode[] = [...children]

      if (hiddenCount.value && !expanded.value) {
        nodes.push(h('li', { class: 'ud-timeline__collapse' }, [
          h(
            'button',
            {
              'type': 'button',
              'class': [
                'ud-timeline__collapse-button',
                { 'is-loading': props.collapseLoading },
              ],
              'disabled': props.collapseLoading,
              'aria-busy': props.collapseLoading || undefined,
              'onClick': onExpandClick,
            },
            props.collapseLoading
              ? [
                  h('span', resolvedLoadingText.value),
                  h(Spin, { label: resolvedLoadingText.value }),
                ]
              : [
                  h('span', expandLabel.value),
                  h(ParkIcon, {
                    class: 'ud-timeline__collapse-chevron',
                    icon: Down,
                  }),
                ],
          ),
        ]))
      }
      else if (hiddenCount.value && expanded.value) {
        nodes.push(h('li', { class: 'ud-timeline__collapse' }, [
          h(
            'button',
            {
              type: 'button',
              class: 'ud-timeline__collapse-button',
              onClick: onCollapseClick,
            },
            [
              h('span', resolvedCollapseText.value),
              h(ParkIcon, {
                class: 'ud-timeline__collapse-chevron',
                icon: Up,
              }),
            ],
          ),
        ]))
      }

      return h('ol', {
        class: [
          'ud-timeline',
          `ud-timeline--${props.direction}`,
          `ud-timeline--${props.spacing}`,
        ],
      }, nodes)
    }
  },
})
</script>
