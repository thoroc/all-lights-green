import { afterAll, describe, expect, it } from 'bun:test'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { clean } from './clean'

describe('clean', () => {
  const root = mkdtempSync(join(tmpdir(), 'alg-clean-'))
  afterAll(() => rmSync(root, { recursive: true, force: true }))

  it('empties a folder that has files in it', () => {
    const out = join(root, 'public')
    mkdirSync(out)
    writeFileSync(join(out, 'old.html'), 'old')
    clean(out)
    expect(readdirSync(out)).toEqual([])
  })
  it('creates a folder that does not exist', () => {
    clean(join(root, 'fresh'))
    expect(existsSync(join(root, 'fresh'))).toBe(true)
  })
})
