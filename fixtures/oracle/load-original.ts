import { readFileSync } from 'node:fs'
import { deliberateChanges } from '../journeys'
import { applyTextChanges, runPage } from '../replay'
import type { PageRun } from '../replay'

export type OriginalSetup = { page: string; names: string[]; storage?: Record<string, string>; seed?: number }
export type Original = { exports: Record<string, any>; run: PageRun; inside: (code: string) => any }

// The oracle: loads an original game from fixtures/originals, with the port's deliberate changes (texts and the save repair), under every fake, with `window.originalPieces = { ... }`
// added just before its script closes, so a test can read the original's data and call its functions to compare a
// ported piece with the same piece of the original. The run comes back too, for the canvas, sound and storage logs.
// inside(code) runs code inside the original's script, so a test can read or set its inner state (`inside('tick = 3')`).
// A name the original does not define throws, so a renamed piece cannot pass by comparing with nothing.
export const loadOriginal = ({ page, names, storage = {}, seed = 7 }: OriginalSetup): Original => {
  const html = applyTextChanges(
    readFileSync(new URL(`../originals/${page}`, import.meta.url), 'utf8'),
    deliberateChanges[page] ?? [],
  )
  const end = html.lastIndexOf('})();')
  const hook = names.map(name => `${name}: typeof ${name} === 'undefined' ? undefined : ${name}`).join(', ')
  const inside = 'window.originalInside = function (code) { return eval(code); };'
  const hooked = `${html.slice(0, end)}window.originalPieces = { ${hook} };\n${inside}\n${html.slice(end)}`
  const run = runPage({ html: hooked, url: `https://alg.test/all-lights-green/${page}`, seed, storage })
  const exports: Record<string, any> = run.win.originalPieces
  const missing = names.filter(name => exports[name] === undefined)
  if (missing.length) throw new Error(`${page} does not define ${missing.join(', ')}`)
  return { exports, run, inside: (code: string) => run.win.originalInside(code) }
}
