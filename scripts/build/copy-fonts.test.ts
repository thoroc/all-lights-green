import { afterAll, describe, expect, it } from 'bun:test'
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { copyFonts } from './copy-fonts'

describe('copyFonts', () => {
  const root = mkdtempSync(join(tmpdir(), 'alg-fonts-'))
  afterAll(() => rmSync(root, { recursive: true, force: true }))

  it("copies the fonts, their stylesheet and their licences into out's fonts folder, but not the folder's README", () => {
    const source = join(root, 'src')
    mkdirSync(source)
    for (const name of ['a.woff2', 'fonts.css', 'a-OFL.txt', 'README.md']) writeFileSync(join(source, name), name)
    const out = join(root, 'out')
    mkdirSync(out)
    copyFonts(source, out)
    expect(readdirSync(join(out, 'fonts')).toSorted()).toEqual(['a-OFL.txt', 'a.woff2', 'fonts.css'])
    expect(readFileSync(join(out, 'fonts', 'a.woff2'), 'utf8')).toBe('a.woff2')
  })
})
