import { describe, expect, it } from 'bun:test'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { compareGoldens } from './compare-goldens'
import { recordGoldens } from './record-goldens'

const script = `document.addEventListener('keydown', function () { document.getElementById('hint').textContent = 'pressed'; });`
const original = `<!doctype html><html><body><div id="hint"></div><script>${script}</script></body></html>`
const journey = { name: 'press', page: 'g.html', seed: 1, storage: {}, steps: [{ label: 'key', do: [{ key: 'x' }] }] }

describe('compareGoldens', () => {
  it('passes a built page that loads the same script from a file', async () => {
    const originals = mkdtempSync(join(tmpdir(), 'alg-originals-'))
    const built = mkdtempSync(join(tmpdir(), 'alg-public-'))
    const goldens = mkdtempSync(join(tmpdir(), 'alg-goldens-'))
    writeFileSync(join(originals, 'g.html'), original)
    writeFileSync(
      join(built, 'g.html'),
      '<!doctype html><html><body><div id="hint"></div><script src="g.js"></script></body></html>',
    )
    writeFileSync(join(built, 'g.js'), script)
    await recordGoldens({ journeys: [journey], pages: originals, out: goldens })
    expect(await compareGoldens({ journeys: [journey], pages: built, goldens, ported: {} })).toEqual({
      lines: ['press: matches'],
      failed: 0,
    })
  })
  it('names where a page that behaves differently first parts from its golden', async () => {
    const originals = mkdtempSync(join(tmpdir(), 'alg-originals-'))
    const built = mkdtempSync(join(tmpdir(), 'alg-public-'))
    const goldens = mkdtempSync(join(tmpdir(), 'alg-goldens-'))
    writeFileSync(join(originals, 'g.html'), original)
    writeFileSync(join(built, 'g.html'), original.replace("'pressed'", "'pushed'"))
    await recordGoldens({ journeys: [journey], pages: originals, out: goldens })
    expect(await compareGoldens({ journeys: [journey], pages: built, goldens, ported: {} })).toEqual({
      lines: ['press: step 1 "key": markup.hint'],
      failed: 1,
    })
  })
  it('fails a journey that has no golden', async () => {
    const built = mkdtempSync(join(tmpdir(), 'alg-public-'))
    const goldens = mkdtempSync(join(tmpdir(), 'alg-goldens-'))
    mkdirSync(join(goldens, 'g'))
    writeFileSync(join(built, 'g.html'), original)
    expect(await compareGoldens({ journeys: [journey], pages: built, goldens, ported: {} })).toEqual({
      lines: [`press: no golden at ${join(goldens, 'g', 'press.json')}`],
      failed: 1,
    })
  })
  it("plays a ported page from port/, as it will be served at the root, against the original's golden", async () => {
    const resolving = `document.addEventListener('keydown', function () { document.getElementById('hint').textContent = new URL('x.html', document.baseURI).pathname; });`
    const originals = mkdtempSync(join(tmpdir(), 'alg-originals-'))
    const built = mkdtempSync(join(tmpdir(), 'alg-public-'))
    const goldens = mkdtempSync(join(tmpdir(), 'alg-goldens-'))
    writeFileSync(
      join(originals, 'g.html'),
      `<!doctype html><html><head></head><body><div id="hint"></div><script>${resolving}</script></body></html>`,
    )
    mkdirSync(join(built, 'port'))
    writeFileSync(
      join(built, 'port', 'g.html'),
      '<!doctype html><html><head><base href="../"></head><body><div id="hint"></div><script src="g.js"></script></body></html>',
    )
    writeFileSync(join(built, 'g.js'), resolving)
    await recordGoldens({ journeys: [journey], pages: originals, out: goldens })
    expect(
      await compareGoldens({ journeys: [journey], pages: built, goldens, ported: { 'g.html': ['press'] } }),
    ).toEqual({ lines: ['press: matches'], failed: 0 })
  })
  it('plays a switched-over port from the root, where it is served once its original is gone', async () => {
    const originals = mkdtempSync(join(tmpdir(), 'alg-originals-'))
    const built = mkdtempSync(join(tmpdir(), 'alg-public-'))
    const goldens = mkdtempSync(join(tmpdir(), 'alg-goldens-'))
    const page =
      '<!doctype html><html><head></head><body><div id="hint"></div><script src="g.js"></script></body></html>'
    writeFileSync(join(originals, 'g.html'), page.replace('<script src="g.js"></script>', `<script>${script}</script>`))
    writeFileSync(join(built, 'g.html'), page)
    writeFileSync(join(built, 'g.js'), script)
    await recordGoldens({ journeys: [journey], pages: originals, out: goldens })
    expect(
      await compareGoldens({ journeys: [journey], pages: built, goldens, ported: { 'g.html': ['press'] } }),
    ).toEqual({ lines: ['press: matches'], failed: 0 })
  })
  it('lists a journey of a ported page that is not ported yet, without playing or failing it', async () => {
    const built = mkdtempSync(join(tmpdir(), 'alg-public-'))
    const goldens = mkdtempSync(join(tmpdir(), 'alg-goldens-'))
    expect(await compareGoldens({ journeys: [journey], pages: built, goldens, ported: { 'g.html': [] } })).toEqual({
      lines: ['press: not yet ported'],
      failed: 0,
    })
  })
})
