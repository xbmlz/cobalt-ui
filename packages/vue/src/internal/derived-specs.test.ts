import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const designDir = fileURLToPath(new URL('../../../../design/', import.meta.url))
const componentsDir = fileURLToPath(new URL('../components/', import.meta.url))
const derivedDoc = readFileSync(
  new URL('../../../../design/derived-specs.md', import.meta.url),
  'utf8',
)

function collectMarkdown(dir: string): string[] {
  const files: string[] = []
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry)
    if (statSync(path).isDirectory())
      files.push(...collectMarkdown(path))
    else if (entry.endsWith('.md'))
      files.push(path)
  }
  return files
}

function specComponentNames() {
  const names = new Set<string>()
  for (const file of collectMarkdown(designDir)) {
    const normalized = file.replace(/\\/g, '/')
    const stem = normalized.slice(normalized.lastIndexOf('/') + 1).replace(/\.md$/, '')
    if (normalized.includes('/button/') || stem.startsWith('button-'))
      names.add('button')
    else if (stem === 'loading')
      names.add('spin')
    else
      names.add(stem)
  }
  return names
}

describe('derived component specs', () => {
  it('covers every base component without a dedicated design spec', () => {
    const specs = specComponentNames()
    const missing = readdirSync(componentsDir)
      .filter(name => statSync(join(componentsDir, name)).isDirectory())
      .filter(name => !specs.has(name))
      .sort()
    const documented = Array.from(derivedDoc.matchAll(/^### ([a-z0-9-]+)$/gm), ([, name]) => name)
      .sort()

    expect(missing.length).toBeGreaterThan(0)
    expect(documented).toEqual(missing)
  })

  it('marks the document as derived and quotes a source for every component', () => {
    expect(derivedDoc).toContain('derived（由已有规范推导）')
    expect(derivedDoc).toContain('不是 Universe Design 的原始规范')
    for (const section of derivedDoc.split(/^### /m).slice(1)) {
      const [name, ...lines] = section.split('\n')
      const body = lines.join('\n')
      expect(body, `${name} should cite its source`).toContain('**来源**')
      expect(body, `${name} should state its derived rule`).toContain('**派生规则**')
    }
  })
})
