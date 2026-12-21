<script lang="ts">
import type { PropType, VNode } from 'vue'
import type { SplitterLayout, SplitterSize } from './types'
import { Down, Left, Right, Up } from '@icon-park/vue-next'
import { useEventListener } from '@vueuse/core'
import {
  cloneVNode,
  computed,
  defineComponent,
  Fragment,
  h,
  mergeProps,
  onBeforeUnmount,
  onMounted,
  provide,
  shallowRef,
} from 'vue'
import ParkIcon from '../../internal/park-icon.vue'
import { SPLITTER_KEY } from './context'
import SplitterPanel from './SplitterPanel.vue'

interface SizeToken {
  value: number
  unit: '%' | 'px'
}

interface PanelMeta {
  vnode: VNode
  size?: SplitterSize
  defaultSize?: SplitterSize
  min?: SplitterSize
  max?: SplitterSize
  collapsible: { start: boolean, end: boolean }
  resizable: boolean
}

interface DragState {
  index: number
  startClient: number
  startSizes: number[]
  available: number
  lastSizes: number[]
}

const DEFAULT_HANDLE_SIZE = 12

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function round(value: number) {
  return Math.round(value * 100) / 100
}

function parseSize(input: SplitterSize | undefined): SizeToken | null {
  if (typeof input === 'number' && Number.isFinite(input))
    return { value: input, unit: '%' }
  if (typeof input !== 'string')
    return null
  const match = input.trim().match(/^(-?\d+(?:\.\d+)?)(%|px)?$/i)
  if (!match)
    return null
  const value = Number(match[1])
  if (!Number.isFinite(value))
    return null
  return {
    value,
    unit: match[2]?.toLowerCase() === 'px'
      ? 'px'
      : '%',
  }
}

function toPercent(input: SplitterSize | undefined, availablePx: number): number | null {
  const parsed = parseSize(input)
  if (!parsed)
    return null
  if (parsed.unit === '%')
    return parsed.value
  return availablePx > 0
    ? (parsed.value / availablePx) * 100
    : null
}

function normalizeCollapsible(value: unknown): { start: boolean, end: boolean } {
  if (value === true || value === '')
    return { start: true, end: true }
  if (value === 'start')
    return { start: true, end: false }
  if (value === 'end')
    return { start: false, end: true }
  if (value && typeof value === 'object') {
    const config = value as { start?: boolean, end?: boolean }
    return {
      start: Boolean(config.start),
      end: Boolean(config.end),
    }
  }
  return { start: false, end: false }
}

function readProp(vnode: VNode, name: string) {
  const props = vnode.props ?? {}
  if (props[name] !== undefined)
    return props[name]
  const kebab = name.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)
  return props[kebab]
}

function normalizePanel(vnode: VNode): PanelMeta {
  const resizableRaw = readProp(vnode, 'resizable')
  return {
    vnode,
    size: readProp(vnode, 'size') as SplitterSize | undefined,
    defaultSize: readProp(vnode, 'defaultSize') as SplitterSize | undefined,
    min: readProp(vnode, 'min') as SplitterSize | undefined,
    max: readProp(vnode, 'max') as SplitterSize | undefined,
    collapsible: normalizeCollapsible(readProp(vnode, 'collapsible')),
    resizable: resizableRaw !== false && resizableRaw !== 'false',
  }
}

function collectPanelVNodes(nodes: VNode[], output: VNode[] = []): VNode[] {
  for (const node of nodes) {
    if (!node)
      continue
    if (node.type === SplitterPanel) {
      output.push(node)
      continue
    }
    if (node.type === Fragment && Array.isArray(node.children))
      collectPanelVNodes(node.children as VNode[], output)
  }
  return output
}

function sameSizes(a: number[], b: number[]) {
  return a.length === b.length && a.every((value, index) => Math.abs(value - b[index]!) < 0.001)
}

function normalizeControlled(input: number[], count: number) {
  if (!count)
    return []
  const values = Array.from({ length: count }, (_, index) => {
    const value = Number(input[index])
    return Number.isFinite(value) && value > 0
      ? value
      : 0
  })
  const total = values.reduce((sum, value) => sum + value, 0)
  if (total <= 0)
    return Array.from({ length: count }, () => round(100 / count))
  return values.map(value => round((value / total) * 100))
}

function computeInitialSizes(panels: PanelMeta[], availablePx: number) {
  if (!panels.length)
    return []
  const parsed = panels.map((panel) => {
    const value = toPercent(panel.size ?? panel.defaultSize, availablePx)
    return value == null
      ? null
      : clamp(value, 0, 100)
  })
  const defined = parsed.filter((value): value is number => value != null)
  const autoCount = parsed.length - defined.length
  if (!autoCount) {
    const total = defined.reduce((sum, value) => sum + value, 0)
    if (total <= 0)
      return Array.from({ length: panels.length }, () => round(100 / panels.length))
    return parsed.map(value => round(((value ?? 0) / total) * 100))
  }
  const definedTotal = defined.reduce((sum, value) => sum + value, 0)
  if (definedTotal >= 100) {
    const scale = 100 / definedTotal
    return parsed.map(value => round(value == null
      ? 0
      : value * scale))
  }
  const autoValue = (100 - definedTotal) / autoCount
  return parsed.map(value => round(value ?? autoValue))
}

export default defineComponent({
  name: 'Splitter',
  inheritAttrs: false,
  props: {
    layout: {
      type: String as PropType<SplitterLayout>,
      default: 'horizontal',
    },
    sizes: {
      type: Array as PropType<number[]>,
      default: undefined,
    },
    step: {
      type: Number,
      default: 1,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    label: {
      type: String,
      default: 'Resize panels',
    },
  },
  emits: {
    'update:sizes': (sizes: number[]) => Array.isArray(sizes),
    'resizeStart': (sizes: number[]) => Array.isArray(sizes),
    'resize': (sizes: number[]) => Array.isArray(sizes),
    'resizeEnd': (sizes: number[]) => Array.isArray(sizes),
    'collapse': (index: number, collapsed: boolean) => Number.isFinite(index) && typeof collapsed === 'boolean',
  },
  setup(props, { slots, attrs, emit }) {
    const rootRef = shallowRef<HTMLElement | null>(null)
    const windowTarget = shallowRef<Window | null>(null)
    const internalSizes = shallowRef<number[]>([])
    const panelCount = shallowRef(0)
    const dragging = shallowRef(false)
    const activeHandle = shallowRef(-1)
    const restoreSizes = new Map<number, number>()
    let currentPanels: PanelMeta[] = []
    let lastSignature = ''
    let hasPixelInitial = false
    let userInteracted = false
    let dragState: DragState | null = null
    let resizeObserver: ResizeObserver | undefined

    const horizontal = computed(() => props.layout !== 'vertical')
    const effectiveSizes = computed(() => {
      if (Array.isArray(props.sizes))
        return normalizeControlled(props.sizes, panelCount.value)
      return internalSizes.value
    })

    provide(SPLITTER_KEY, { sizes: effectiveSizes })

    function handleSizePx(root: HTMLElement | null) {
      if (!root || typeof getComputedStyle === 'undefined')
        return DEFAULT_HANDLE_SIZE
      try {
        const raw = getComputedStyle(root).getPropertyValue('--ud-splitter-bar-size')
        const parsed = Number.parseFloat(raw)
        return Number.isFinite(parsed)
          ? parsed
          : DEFAULT_HANDLE_SIZE
      }
      catch {
        return DEFAULT_HANDLE_SIZE
      }
    }

    function availableSize(root: HTMLElement | null, count: number) {
      if (!root)
        return 0
      const rect = root.getBoundingClientRect()
      const total = horizontal.value ? rect.width : rect.height
      return Math.max(0, total - Math.max(0, count - 1) * handleSizePx(root))
    }

    function resolveBounds(panel: PanelMeta, availablePx: number, collapsed: boolean) {
      const minValue = toPercent(panel.min, availablePx)
      const maxValue = toPercent(panel.max, availablePx)
      let min = minValue == null
        ? 0
        : clamp(minValue, 0, 100)
      const max = maxValue == null
        ? 100
        : clamp(maxValue, 0, 100)
      if (min > max)
        min = max
      if (collapsed)
        min = 0
      return { min, max }
    }

    function canResize(index: number) {
      if (props.disabled)
        return false
      const left = currentPanels[index]
      const right = currentPanels[index + 1]
      return Boolean(left && right && left.resizable && right.resizable)
    }

    function pairRange(index: number, baseSizes: number[], availablePx: number) {
      const left = currentPanels[index]
      const right = currentPanels[index + 1]
      if (!left || !right || baseSizes[index] == null || baseSizes[index + 1] == null)
        return null
      const total = baseSizes[index]! + baseSizes[index + 1]!
      const leftBounds = resolveBounds(left, availablePx, baseSizes[index]! <= 0.01)
      const rightBounds = resolveBounds(right, availablePx, baseSizes[index + 1]! <= 0.01)
      const minLeft = Math.max(leftBounds.min, total - rightBounds.max)
      const maxLeft = Math.min(leftBounds.max, total - rightBounds.min)
      if (minLeft > maxLeft)
        return null
      return { total, minLeft, maxLeft }
    }

    function pairSizesForLeft(index: number, baseSizes: number[], desiredLeft: number, availablePx: number) {
      const range = pairRange(index, baseSizes, availablePx)
      if (!range)
        return null
      const left = round(clamp(desiredLeft, range.minLeft, range.maxLeft))
      const next = baseSizes.slice()
      next[index] = left
      next[index + 1] = round(range.total - left)
      return next
    }

    function commitSizes(next: number[], user = true) {
      const normalized = next.map(round)
      if (user)
        userInteracted = true
      if (!Array.isArray(props.sizes))
        internalSizes.value = normalized
      emit('update:sizes', normalized)
      emit('resize', normalized)
    }

    function distributeAmount(sizes: number[], amount: number, exclude: number, availablePx: number) {
      let remaining = amount
      const order = [
        exclude + 1,
        exclude - 1,
        ...sizes.map((_, index) => index),
      ].filter((index, position, all) => index >= 0 && index < sizes.length && index !== exclude && all.indexOf(index) === position)
      for (const index of order) {
        if (remaining <= 0.001)
          break
        const panel = currentPanels[index]
        if (!panel)
          continue
        const bounds = resolveBounds(panel, availablePx, false)
        const room = Math.max(0, bounds.max - sizes[index]!)
        const added = Math.min(room, remaining)
        sizes[index] = round(sizes[index]! + added)
        remaining -= added
      }
    }

    function collapsePanel(index: number, collapse: boolean) {
      const panel = currentPanels[index]
      if (!panel || props.disabled)
        return
      const sizes = effectiveSizes.value.slice()
      const availablePx = availableSize(rootRef.value, currentPanels.length)
      if (collapse) {
        const current = sizes[index] ?? 0
        if (current <= 0.01)
          return
        restoreSizes.set(index, current)
        sizes[index] = 0
        distributeAmount(sizes, current, index, availablePx)
        commitSizes(sizes)
        emit('collapse', index, true)
        return
      }
      const bounds = resolveBounds(panel, availablePx, true)
      const parsedFallback = toPercent(panel.defaultSize ?? panel.size, availablePx)
      const fallback = parsedFallback ?? 30
      const desired = clamp(restoreSizes.get(index) ?? fallback, bounds.min, bounds.max)
      let needed = desired
      const order = [
        index + 1,
        index - 1,
        ...sizes.map((_, position) => position),
      ].filter((position, positionIndex, all) => position >= 0 && position < sizes.length && position !== index && all.indexOf(position) === positionIndex)
      for (const neighbor of order) {
        if (needed <= 0.001)
          break
        const neighborPanel = currentPanels[neighbor]
        if (!neighborPanel)
          continue
        const neighborBounds = resolveBounds(neighborPanel, availablePx, false)
        const canTake = Math.max(0, sizes[neighbor]! - neighborBounds.min)
        const taken = Math.min(canTake, needed)
        sizes[neighbor] = round(sizes[neighbor]! - taken)
        needed -= taken
      }
      const added = desired - needed
      if (added <= 0.001)
        return
      sizes[index] = round(added)
      commitSizes(sizes)
      emit('collapse', index, false)
    }

    function toggleCollapse(index: number) {
      if (props.disabled || !currentPanels[index])
        return
      const collapsed = (effectiveSizes.value[index] ?? 0) <= 0.01
      collapsePanel(index, !collapsed)
    }

    function collapseTargetForHandle(index: number) {
      const left = currentPanels[index]
      const right = currentPanels[index + 1]
      const sizes = effectiveSizes.value
      if (left?.collapsible.end && (sizes[index] ?? 0) <= 0.01)
        return index
      if (right?.collapsible.start && (sizes[index + 1] ?? 0) <= 0.01)
        return index + 1
      if (left?.collapsible.end)
        return index
      if (right?.collapsible.start)
        return index + 1
      return -1
    }

    function toggleHandleCollapse(index: number) {
      const target = collapseTargetForHandle(index)
      if (target >= 0)
        toggleCollapse(target)
    }

    function axisClient(event: PointerEvent | MouseEvent) {
      return horizontal.value ? event.clientX : event.clientY
    }

    function onHandlePointerDown(index: number, event: PointerEvent) {
      if (!canResize(index) || event.button !== 0)
        return
      const root = rootRef.value
      if (!root)
        return
      event.preventDefault()
      const handle = event.currentTarget as HTMLElement | null
      handle?.focus?.({ preventScroll: true })
      const startSizes = effectiveSizes.value.slice()
      dragState = {
        index,
        startClient: axisClient(event),
        startSizes,
        available: availableSize(root, currentPanels.length),
        lastSizes: startSizes,
      }
      dragging.value = true
      activeHandle.value = index
      emit('resizeStart', startSizes)
    }

    function onPointerMove(event: PointerEvent) {
      if (!dragState || !canResize(dragState.index))
        return
      if (dragState.available <= 0)
        return
      const delta = ((axisClient(event) - dragState.startClient) / dragState.available) * 100
      const desiredLeft = (dragState.startSizes[dragState.index] ?? 0) + delta
      const next = pairSizesForLeft(dragState.index, dragState.startSizes, desiredLeft, dragState.available)
      if (!next)
        return
      dragState.lastSizes = next
      if (sameSizes(effectiveSizes.value, next))
        return
      commitSizes(next)
    }

    function endDrag() {
      if (!dragState)
        return
      const finalSizes = dragState.lastSizes
      dragState = null
      dragging.value = false
      activeHandle.value = -1
      emit('resizeEnd', finalSizes)
    }

    function onHandleKeydown(index: number, event: KeyboardEvent) {
      if (props.disabled)
        return
      if (event.key === 'Enter' || event.key === ' ') {
        if (collapseTargetForHandle(index) >= 0) {
          event.preventDefault()
          toggleHandleCollapse(index)
        }
        return
      }
      if (!canResize(index))
        return
      const backward = horizontal.value ? 'ArrowLeft' : 'ArrowUp'
      const forward = horizontal.value ? 'ArrowRight' : 'ArrowDown'
      const current = effectiveSizes.value
      const availablePx = availableSize(rootRef.value, currentPanels.length)
      let next: number[] | null = null
      if (event.key === backward || event.key === forward) {
        const delta = event.key === backward
          ? -props.step
          : props.step
        next = pairSizesForLeft(index, current, (current[index] ?? 0) + delta, availablePx)
      }
      else if (event.key === 'Home' || event.key === 'End') {
        const range = pairRange(index, current, availablePx)
        if (range) {
          next = pairSizesForLeft(index, current, event.key === 'Home'
            ? range.minLeft
            : range.maxLeft, availablePx)
        }
      }
      if (!next)
        return
      event.preventDefault()
      if (sameSizes(current, next))
        return
      commitSizes(next)
    }

    function onHandleDoubleClick(index: number) {
      if (!props.disabled)
        toggleHandleCollapse(index)
    }

    function renderCollapseButton(
      handleIndex: number,
      side: 'start' | 'end',
      sizes: number[],
    ) {
      const panelIndex = side === 'end'
        ? handleIndex
        : handleIndex + 1
      const panel = currentPanels[panelIndex]
      if (!panel)
        return null
      const enabled = side === 'end'
        ? panel.collapsible.end
        : panel.collapsible.start
      if (!enabled)
        return null
      const collapsed = (sizes[panelIndex] ?? 0) <= 0.01
      const isHorizontal = horizontal.value
      let icon = Left
      if (isHorizontal) {
        icon = side === 'end'
          ? (collapsed ? Right : Left)
          : (collapsed ? Left : Right)
      }
      else {
        icon = side === 'end'
          ? (collapsed ? Down : Up)
          : (collapsed ? Up : Down)
      }
      const text = collapsed ? 'Expand panel' : 'Collapse panel'
      return h('button', {
        'key': `splitter-collapse-${handleIndex}-${side}`,
        'type': 'button',
        'class': ['ud-splitter__collapse', `ud-splitter__collapse--${side}`],
        'aria-label': text,
        'title': text,
        'disabled': props.disabled || undefined,
        'onPointerdown': (event: PointerEvent) => event.stopPropagation(),
        'onClick': (event: MouseEvent) => {
          event.stopPropagation()
          toggleCollapse(panelIndex)
        },
      }, [
        h(ParkIcon, { icon }),
      ])
    }

    function renderHandle(index: number, sizes: number[]) {
      const left = currentPanels[index]!
      const right = currentPanels[index + 1]!
      const availablePx = availableSize(rootRef.value, currentPanels.length)
      const range = pairRange(index, sizes, availablePx)
      const leftBounds = resolveBounds(left, availablePx, (sizes[index] ?? 0) <= 0.01)
      const resizable = canResize(index)
      const collapseButtons: VNode[] = []
      if (left.collapsible.end) {
        const button = renderCollapseButton(index, 'end', sizes)
        if (button)
          collapseButtons.push(button)
      }
      if (right.collapsible.start) {
        const button = renderCollapseButton(index, 'start', sizes)
        if (button)
          collapseButtons.push(button)
      }
      return h('div', {
        'key': `splitter-handle-${index}`,
        'class': [
          'ud-splitter__handle',
          {
            'is-active': dragging.value && activeHandle.value === index,
            'is-disabled': !resizable,
          },
        ],
        'role': 'separator',
        'aria-label': props.label,
        'aria-orientation': horizontal.value ? 'vertical' : 'horizontal',
        'aria-valuemin': round(range?.minLeft ?? leftBounds.min),
        'aria-valuemax': round(range?.maxLeft ?? leftBounds.max),
        'aria-valuenow': round(sizes[index] ?? 0),
        'aria-disabled': props.disabled ? 'true' : undefined,
        'tabindex': props.disabled
          ? -1
          : 0,
        'onPointerdown': (event: PointerEvent) => onHandlePointerDown(index, event),
        'onKeydown': (event: KeyboardEvent) => onHandleKeydown(index, event),
        'onDblclick': () => onHandleDoubleClick(index),
      }, collapseButtons)
    }

    function measure() {
      if (!rootRef.value || props.sizes || userInteracted || !hasPixelInitial)
        return
      const next = computeInitialSizes(currentPanels, availableSize(rootRef.value, currentPanels.length))
      if (next.length && !sameSizes(next, internalSizes.value))
        internalSizes.value = next
    }

    useEventListener(windowTarget, 'pointermove', onPointerMove)
    useEventListener(windowTarget, 'pointerup', endDrag)
    useEventListener(windowTarget, 'pointercancel', endDrag)

    onMounted(() => {
      windowTarget.value = window
      measure()
      if (typeof ResizeObserver !== 'undefined' && rootRef.value) {
        resizeObserver = new ResizeObserver(() => measure())
        resizeObserver.observe(rootRef.value)
      }
    })

    onBeforeUnmount(() => {
      resizeObserver?.disconnect()
      dragState = null
    })

    return () => {
      const children = collectPanelVNodes(slots.default?.() ?? [])
      currentPanels = children.map(normalizePanel)
      panelCount.value = currentPanels.length
      const signature = currentPanels.map((panel) => {
        const values = [
          panel.size,
          panel.defaultSize,
          panel.collapsible.start,
          panel.collapsible.end,
          panel.resizable,
        ]
        return values.map(value => value == null
          ? ''
          : String(value)).join(':')
      }).join('|')
      hasPixelInitial = currentPanels.some((panel) => {
        const parsed = parseSize(panel.size ?? panel.defaultSize)
        return parsed?.unit === 'px'
      })
      if (!Array.isArray(props.sizes) && (internalSizes.value.length !== currentPanels.length || signature !== lastSignature)) {
        internalSizes.value = computeInitialSizes(currentPanels, availableSize(rootRef.value, currentPanels.length))
        lastSignature = signature
        userInteracted = false
      }
      const sizes = effectiveSizes.value
      const nodes: VNode[] = []
      currentPanels.forEach((panel, index) => {
        nodes.push(cloneVNode(panel.vnode, { splitterIndex: index }))
        if (index < currentPanels.length - 1)
          nodes.push(renderHandle(index, sizes))
      })
      return h('div', mergeProps({
        'ref': rootRef,
        'class': [
          'ud-splitter',
          `ud-splitter--${horizontal.value ? 'horizontal' : 'vertical'}`,
          { 'ud-splitter--resizing': dragging.value, 'ud-splitter--disabled': props.disabled },
        ],
        'role': 'group',
        'aria-label': props.label,
      }, attrs), nodes)
    }
  },
})
</script>
