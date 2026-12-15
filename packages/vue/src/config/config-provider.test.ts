// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import Pagination from '../components/pagination/Pagination.vue'
import ConfigProvider from './ConfigProvider.vue'

function mountProvider(props: Record<string, unknown> = {}) {
  return mount(ConfigProvider, {
    props,
    slots: {
      default: () => h(Pagination, {
        total: 100,
        pageSize: 10,
        page: 1,
      }),
    },
  })
}

describe('config provider', () => {
  it('passes the chosen locale down to child components', () => {
    const wrapper = mountProvider({ locale: 'zh-CN' })
    expect(wrapper.text()).toContain('共 100 条')
  })

  it('falls back to English without a locale', () => {
    const wrapper = mountProvider()
    expect(wrapper.text()).toContain('Total 100 items')
  })
})
