import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { applyTextChanges, playJourney } from '../../fixtures/replay'
import type { Journey } from '../../fixtures/replay'
import { markersMissing } from './markers-missing'

export type Outcome = { lines: string[]; failed: number }
export type Recording = {
  journeys: Journey[]
  pages: string
  out: string
  changes?: Record<string, [string, string][]>
}

// Plays each journey on its page in pages (the originals) and writes what was played to
// <out>/<page name>/<journey>.json, playing each original with the port's deliberate text changes (changes) in
// place of its own wording. A journey whose `shows` markers do not all appear gets no golden and counts as
// failed: it did not reach what its name claims, so its recording would prove nothing.
export const recordGoldens = async ({ journeys, pages, out, changes = {} }: Recording): Promise<Outcome> => {
  const lines: string[] = []
  for (const journey of journeys) {
    const page = applyTextChanges(readFileSync(join(pages, journey.page), 'utf8'), changes[journey.page] ?? [])
    const played = await playJourney(page, journey)
    const missing = markersMissing(journey, played)
    const folder = join(out, journey.page.replace(/\.html$/, ''))
    if (missing.length) {
      lines.push(`${journey.name}: does not show ${missing.join(' | ')}`)
      continue
    }
    mkdirSync(folder, { recursive: true })
    writeFileSync(join(folder, `${journey.name}.json`), `${JSON.stringify(played, null, 2)}\n`)
    lines.push(`${journey.name}: recorded`)
  }
  return { lines, failed: lines.filter(line => !line.endsWith(': recorded')).length }
}
