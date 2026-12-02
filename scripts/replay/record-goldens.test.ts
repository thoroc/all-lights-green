import { describe, expect, it } from 'bun:test'
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { recordGoldens } from './record-goldens'

const page = `<!doctype html><html><body><div id="hint"></div><script>
  document.addEventListener('keydown', function () { document.getElementById('hint').textContent = 'pressed'; });
</script></body></html>`
const journey = { name: 'press', page: 'g.html', seed: 1, storage: {}, steps: [{ label: 'key', do: [{ key: 'x' }] }] }

describe('recordGoldens', () => {
  it('plays each journey on its page and writes what was played, in a folder named for the page', async () => {
    const pages = mkdtempSync(join(tmpdir(), 'alg-pages-'))
    const out = mkdtempSync(join(tmpdir(), 'alg-goldens-'))
    writeFileSync(join(pages, 'g.html'), page)
    const outcome = await recordGoldens({ journeys: [{ ...journey, shows: ['pressed'] }], pages, out })
    expect(outcome).toEqual({ lines: ['press: recorded'], failed: 0 })
    const golden = JSON.parse(readFileSync(join(out, 'g', 'press.json'), 'utf8'))
    expect(golden.steps.map((step: any) => step.shot.markup.hint)).toEqual([
      '<div id="hint"></div>',
      '<div id="hint">pressed</div>',
    ])
  })
  it("writes the port's deliberate rewording of a page's text in place of the original's, before checking markers", async () => {
    const pages = mkdtempSync(join(tmpdir(), 'alg-pages-'))
    const out = mkdtempSync(join(tmpdir(), 'alg-goldens-'))
    writeFileSync(join(pages, 'g.html'), page)
    const changes = { 'g.html': [['pressed', 'pushed in']] as [string, string][] }
    const outcome = await recordGoldens({ journeys: [{ ...journey, shows: ['pushed'] }], pages, out, changes })
    expect(outcome).toEqual({ lines: ['press: recorded'], failed: 0 })
    const golden = JSON.parse(readFileSync(join(out, 'g', 'press.json'), 'utf8'))
    expect(golden.steps[1].shot.markup.hint).toBe('<div id="hint">pushed in</div>')
  })
  it('writes no golden for a journey that does not show what it claims, and counts it as failed', async () => {
    const pages = mkdtempSync(join(tmpdir(), 'alg-pages-'))
    const out = mkdtempSync(join(tmpdir(), 'alg-goldens-'))
    writeFileSync(join(pages, 'g.html'), page)
    const outcome = await recordGoldens({ journeys: [{ ...journey, shows: ['pressed', 'never'] }], pages, out })
    expect(outcome).toEqual({ lines: ['press: does not show never'], failed: 1 })
    expect(existsSync(join(out, 'g', 'press.json'))).toBe(false)
  })
})
