// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Anchor from './Anchor.vue'

const items = [
  { key: 'intro', label: '介绍' },
  {
    key: 'usage',
    label: '使用',
    children: [
      { key: 'basic', label: '基础用法' },
    ],
  },
]

describe('anchor', () => {
  it('renders a link per item and its children', () => {
    const wrapper = mount(Anchor, {
      props: { items },
    })
    const links = wrapper.findAll('.ud-anchor__link')
    expect(links).toHaveLength(3)
    expect(links.map(link => link.text())).toEqual(['介绍', '使用', '基础用法'])
  })

  it('marks child links as sub entries with their depth', () => {
    const wrapper = mount(Anchor, {
      props: { items },
    })
    const sub = wrapper.findAll('.ud-anchor__link')[2]!
    expect(sub.classes()).toContain('ud-anchor__link--sub')
    expect(sub.attributes('style')).toContain('--ud-anchor-depth: 1')
  })
})
