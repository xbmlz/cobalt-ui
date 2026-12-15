// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'
import { parseThemeMode, resolveTheme, THEME_STORAGE_KEY, useTheme } from './theme'

const Host = defineComponent({
  setup() {
    const theme = useTheme()
    return () => h('div', {
      'class': 'probe',
      'data-mode': theme.mode.value,
      'data-dark': String(theme.isDark.value),
      'data-resolved': theme.resolved.value,
      'onClick': () => theme.toggle(),
    })
  },
})

afterEach(() => {
  localStorage.clear()
  document.documentElement.classList.remove('dark')
})

describe('theme helpers', () => {
  it('resolves the auto mode from the preferred scheme', () => {
    expect(resolveTheme('auto', true)).toBe('dark')
    expect(resolveTheme('auto', false)).toBe('light')
    expect(resolveTheme('light', true)).toBe('light')
    expect(resolveTheme('dark', false)).toBe('dark')
  })

  it('parses only known modes and falls back to auto', () => {
    expect(parseThemeMode('dark')).toBe('dark')
    expect(parseThemeMode('light')).toBe('light')
    expect(parseThemeMode('auto')).toBe('auto')
    expect(parseThemeMode('sepia')).toBe('auto')
    expect(parseThemeMode(null)).toBe('auto')
  })
})

describe('useTheme', () => {
  it('restores the stored mode on mount', async () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    const wrapper = mount(Host)
    await nextTick()
    expect(wrapper.find('.probe').attributes('data-mode')).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    wrapper.unmount()
  })

  it('toggles the mode, persists it and updates the document class', async () => {
    const wrapper = mount(Host)
    await nextTick()
    await wrapper.find('.probe').trigger('click')
    const probe = wrapper.find('.probe')
    expect(probe.attributes('data-mode')).toBe('dark')
    expect(probe.attributes('data-resolved')).toBe('dark')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)

    await probe.trigger('click')
    expect(probe.attributes('data-mode')).toBe('light')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    wrapper.unmount()
  })
})
