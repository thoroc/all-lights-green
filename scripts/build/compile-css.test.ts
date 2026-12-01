import { afterAll, describe, expect, it } from 'bun:test'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { compileCss } from './compile-css'

describe('compileCss', () => {
  const root = mkdtempSync(join(tmpdir(), 'alg-css-'))
  afterAll(() => rmSync(root, { recursive: true, force: true }))

  it("compiles the site's stylesheet with the theme and the classes the page uses", async () => {
    await compileCss('src/styles.css', join(root, 'styles.css'))
    const css = readFileSync(join(root, 'styles.css'), 'utf8')
    expect(css).toContain('--color-night')
    expect(css).toContain('.bg-learn')
  })
})
