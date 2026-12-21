import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const docsRoot = fileURLToPath(new URL('../../../../docs/', import.meta.url))
const ignoredPages = new Set(['index.md', 'installation.md'])

function markdownFiles(dir: string): string[] {
  const files: string[] = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory())
      files.push(...markdownFiles(path))
    else if (entry.name.endsWith('.md'))
      files.push(path)
  }
  return files
}

function sectionHasDemo(lines: string[], headingIndex: number, level: number) {
  for (let index = headingIndex + 1; index < lines.length; index += 1) {
    const heading = lines[index]!.match(/^(#{2,3})\s+/)
    if (heading && heading[1]!.length <= level)
      return false
    if (/^:::demo\s+/.test(lines[index]!))
      return true
  }
  return false
}

function missingDemoSections(file: string) {
  const lines = readFileSync(file, 'utf8').split(/\r?\n/)
  const missing: string[] = []
  let inApi = false

  for (let index = 0; index < lines.length; index += 1) {
    const match = lines[index]!.match(/^(#{2,3})\s+(.+)/)
    if (!match)
      continue
    const level = match[1]!.length
    const title = match[2]!.trim()
    if (level === 2)
      inApi = title === 'API'
    if (inApi)
      continue
    if (!sectionHasDemo(lines, index, level))
      missing.push(title)
  }

  return missing
}

describe('docs demo coverage', () => {
  it('gives every component docs section a live demo', () => {
    const missing: string[] = []
    for (const dir of ['components', 'pro']) {
      const files = markdownFiles(join(docsRoot, dir))
        .filter(file => !ignoredPages.has(file.split(/[\\/]/).at(-1) ?? ''))
        .sort()
      for (const file of files) {
        const sections = missingDemoSections(file)
        if (sections.length)
          missing.push(`${file.slice(docsRoot.length)}: ${sections.join(', ')}`)
      }
    }
    expect(missing).toEqual([])
  })

  it('resolves every demo marker to an existing example file', () => {
    const broken: string[] = []
    for (const dir of ['components', 'pro']) {
      for (const file of markdownFiles(join(docsRoot, dir))) {
        const source = readFileSync(file, 'utf8')
        for (const match of source.matchAll(/^:::demo\s+(\S+)/gm)) {
          const example = join(docsRoot, 'examples', `${match[1]}.vue`)
          if (!existsSync(example))
            broken.push(`${file.slice(docsRoot.length)}: ${match[1]}`)
        }
      }
    }
    expect(broken).toEqual([])
  })
})
