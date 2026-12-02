import { basementJourneys, groundJourneys } from '../../fixtures/journeys'
import { compareGoldens, recordGoldens } from '.'

// `bun scripts/replay/main.ts record [out]` plays every journey on the originals in fixtures/originals and writes the
// goldens (to fixtures/replay/goldens unless out is given). Any other first argument compares: every journey played on
// the built pages (public/ unless a folder is given) against the goldens. The time zone is pinned so the certificate
// date reads the same on every machine.
process.env.TZ = 'UTC'
const [mode, folder] = process.argv.slice(2)
const journeys = [...basementJourneys, ...groundJourneys]
const goldens = 'fixtures/replay/goldens'
const outcome =
  mode === 'record'
    ? await recordGoldens({ journeys, pages: 'fixtures/originals', out: folder ?? goldens })
    : await compareGoldens({ journeys, pages: folder ?? 'public', goldens })
process.stdout.write(`${outcome.lines.join('\n')}\n`)
process.stdout.write(`${journeys.length} journeys, ${outcome.failed} failed\n`)
process.exitCode = outcome.failed ? 1 : 0
