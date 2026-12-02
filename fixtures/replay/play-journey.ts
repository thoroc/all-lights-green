import { act } from './act'
import type { Action } from './act'
import type { Device } from './install-device'
import { runPage } from './run-page'
import { snapshot } from './snapshot'
import type { Snapshot } from './snapshot'

export type Step = { label: string; do: Action[] }
export type Journey = {
  name: string
  page: string
  query?: string
  seed: number
  storage: Record<string, string>
  device?: Device
  steps: Step[]
  // Text that must appear in the journey's snapshots when it is played against the original: proof that it reached
  // what its name claims. The recorder checks it; playJourney does not.
  shows?: string[]
}
export type Played = { name: string; steps: { label: string; shot: Snapshot }[] }

// Plays a journey through a game page opened at https://alg.test/all-lights-green/<page><query>: a snapshot once the page
// has loaded, then one after each step, each taken once the page's promises have settled. It stops at the first snapshot
// whose address differs from the one opened, because a real browser would have left the page there.
export const playJourney = async (html: string, journey: Journey): Promise<Played> => {
  const opened = `/all-lights-green/${journey.page}${journey.query ?? ''}`
  const { seed, storage, device } = journey
  const run = runPage({ html, url: `https://alg.test${opened}`, seed, storage, ...(device ? { device } : {}) })
  await new Promise(resolve => setTimeout(resolve, 0))
  const played: Played = { name: journey.name, steps: [{ label: 'load', shot: snapshot(run) }] }
  for (const step of journey.steps) {
    if (played.steps.at(-1)?.shot.location !== opened) break
    for (const action of step.do) act(run, action)
    await new Promise(resolve => setTimeout(resolve, 0))
    played.steps.push({ label: step.label, shot: snapshot(run) })
  }
  return played
}
