import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { playJourney } from '../../fixtures/replay'
import type { Journey } from '../../fixtures/replay'
import { firstDifference } from './first-difference'
import { inlineScripts } from './inline-scripts'
import { pageAtRoot } from './page-at-root'
import type { Outcome } from './record-goldens'

export type Comparison = { journeys: Journey[]; pages: string; goldens: string; ported: Record<string, string[]> }

// Plays each journey on its built page in pages (public/) and compares what was played with the golden recorded from
// the original: "matches", the first step and part that differ, or no golden. A page named in ported is the port: in
// pages/port/ until its switch-over (played as it will be served at the root), then at the root; only the journeys listed for it are played, and the rest are
// "not yet ported" without failing. Every other page is the original, and every journey on it is played.
export const compareGoldens = async ({ journeys, pages, goldens, ported }: Comparison): Promise<Outcome> => {
  const lines: string[] = []
  for (const journey of journeys) {
    const listed = ported[journey.page]
    if (listed && !listed.includes(journey.name)) {
      lines.push(`${journey.name}: not yet ported`)
      continue
    }
    const golden = join(goldens, journey.page.replace(/\.html$/, ''), `${journey.name}.json`)
    if (!existsSync(golden)) {
      lines.push(`${journey.name}: no golden at ${golden}`)
      continue
    }
    const beside = join(pages, 'port', journey.page)
    const built = readFileSync(listed && existsSync(beside) ? beside : join(pages, journey.page), 'utf8')
    const page = inlineScripts(pageAtRoot(built), src => readFileSync(join(pages, src), 'utf8'))
    const played = await playJourney(page, journey)
    lines.push(`${journey.name}: ${firstDifference(JSON.parse(readFileSync(golden, 'utf8')), played) ?? 'matches'}`)
  }
  return { lines, failed: lines.filter(line => !/: (matches|not yet ported)$/.test(line)).length }
}
