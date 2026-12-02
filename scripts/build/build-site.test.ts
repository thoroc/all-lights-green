import { afterAll, describe, expect, it } from 'bun:test'
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { buildSite } from './build-site'

describe('buildSite', () => {
  const out = mkdtempSync(join(tmpdir(), 'alg-site-'))
  afterAll(() => rmSync(out, { recursive: true, force: true }))

  it('writes the page, its script and styles, and both games built from source, each page showing the version and loading the fonts from the site itself, for GitHub Pages', async () => {
    await buildSite({ source: 'src', out, version: 'v9.9.9-test' })
    expect(readdirSync(out).toSorted()).toEqual([
      '.nojekyll',
      'basement-bootcamp.css',
      'basement-bootcamp.html',
      'basement-bootcamp.js',
      'fonts',
      'ground-control.css',
      'ground-control.html',
      'ground-control.js',
      'index.html',
      'main.js',
      'styles.css',
    ])
    for (const page of ['index.html', 'basement-bootcamp.html', 'ground-control.html']) {
      const html = readFileSync(join(out, page), 'utf8')
      expect([page, html.includes('v9.9.9-test'), html.includes('__VERSION__')]).toEqual([page, true, false])
      expect([page, html.includes('href="fonts/fonts.css"'), html.includes('fonts.googleapis')]).toEqual([
        page,
        true,
        false,
      ])
    }
    expect(readdirSync(join(out, 'fonts')).toSorted()).toEqual([
      'fonts.css',
      'press-start-2p-OFL.txt',
      'press-start-2p-latin-400.woff2',
      'vt323-OFL.txt',
      'vt323-latin-400.woff2',
    ])
  }, 15000)
})
