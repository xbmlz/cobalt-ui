import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const componentsDir = fileURLToPath(new URL('./', import.meta.url))
const doc = readFileSync(
  new URL('../../../design/pro-derived-specs.md', import.meta.url),
  'utf8',
)

describe('pro derived component specs', () => {
  it('covers every Pro component', () => {
    const components = readdirSync(componentsDir)
      .filter(name => name.startsWith('pro-') && statSync(join(componentsDir, name)).isDirectory())
      .sort()
    const documented = Array.from(doc.matchAll(/^### ([a-z0-9-]+)$/gm), ([, name]) => name)
      .sort()

    expect(documented).toEqual(components)
  })

  it('cites a source and derived rule for every Pro component', () => {
    expect(doc).toContain('derived（由基础组件规范与 `design/design-language/` 推导）')
    for (const section of doc.split(/^### /m).slice(1)) {
      const [name, ...lines] = section.split('\n')
      const body = lines.join('\n')
      expect(body, `${name} should cite its source`).toContain('**来源**')
      expect(body, `${name} should state its derived rule`).toContain('**派生规则**')
    }
  })

  it('keeps Pro theme colors on tokens', () => {
    const theme = readFileSync(new URL('./theme.css', import.meta.url), 'utf8')
    expect(theme).not.toMatch(/#[0-9a-f]{3,8}|rgba?\(/i)
  })
})
