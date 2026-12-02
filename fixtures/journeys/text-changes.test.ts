import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { textChanges } from './text-changes'

describe('textChanges', () => {
  it.each(Object.entries(textChanges))(
    'names texts the original %s really has, each changed, into text that needs no escaping in a script or the page',
    (page, changes) => {
      const original = readFileSync(new URL(`../originals/${page}`, import.meta.url), 'utf8')
      for (const [from, to] of changes) {
        expect(original).toContain(from)
        expect(to).not.toBe(from)
        expect(to).not.toMatch(/['"\\<&]/)
      }
    },
  )
})
