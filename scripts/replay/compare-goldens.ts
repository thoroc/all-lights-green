import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { playJourney } from '../../fixtures/replay'
import type { Journey } from '../../fixtures/replay'
import { firstDifference } from './first-difference'
import { inlineScripts } from './inline-scripts'
import type { Outcome } from './record-goldens'

export type Comparison = { journeys: Journey[]; pages: string; goldens: string }

// Plays each journey on its built page in pages (public/), with the page's own scripts put inline, and compares what
// was played with the golden recorded from the original: "matches", the first step and part that differ, or no golden.
export const compareGoldens = async ({ journeys, pages, goldens }: Comparison): Promise<Outcome> => {
  const lines: string[] = []
  for (const journey of journeys) {
    const golden = join(goldens, journey.page.replace(/\.html$/, ''), `${journey.name}.json`)
    if (!existsSync(golden)) {
      lines.push(`${journey.name}: no golden at ${golden}`)
      continue
    }
    const page = inlineScripts(readFileSync(join(pages, journey.page), 'utf8'), src =>
      readFileSync(join(pages, src), 'utf8'),
    )
    const played = await playJourney(page, journey)
    lines.push(`${journey.name}: ${firstDifference(JSON.parse(readFileSync(golden, 'utf8')), played) ?? 'matches'}`)
  }
  return { lines, failed: lines.filter(line => !line.endsWith(': matches')).length }
}
