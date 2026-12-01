import { Window } from 'happy-dom'
import { fakeClock, seededRandom } from '../fakes'
import type { FakeClock } from '../fakes'
import { installClaude } from './install-claude'
import { installDevice } from './install-device'
import type { Device } from './install-device'
import { installMedia } from './install-media'
import { installTime } from './install-time'

export type PageRun = { win: any; clock: FakeClock; canvasLog: string[]; audioLog: string[]; downloads: string[] }
export type PageSetup = { html: string; url: string; seed: number; storage: Record<string, string>; device?: Device }

// Runs a game page with every source of difference faked: time stands at 01-12-2026 10:00 UTC until the clock is
// advanced, random numbers come from the seed, and canvas, sound and downloads are recorded. The page is written into
// a window rather than navigated to, because happy-dom's navigation never completes once the timers are faked.
// Completion records are kept under "<page name>-completions-v1", the player id under "all-lights-green-player-v1".
export const runPage = ({ html, url, seed, storage, device }: PageSetup): PageRun => {
  const win: any = new Window({
    url,
    settings: {
      enableJavaScriptEvaluation: true,
      suppressInsecureJavaScriptEnvironmentWarning: true,
      disableCSSFileLoading: true,
      handleDisabledFileLoadingAsSuccess: true,
    },
  })
  const run: PageRun = { win, clock: fakeClock(), canvasLog: [], audioLog: [], downloads: [] }
  for (const [key, value] of Object.entries(storage)) win.localStorage.setItem(key, value)
  installTime(win, run.clock, seededRandom(seed), Date.UTC(2026, 11, 1, 10, 0, 0))
  installDevice(win, device ?? { reducedMotion: false, sceneWidth: 0 })
  installMedia(win, { canvasLog: run.canvasLog, audioLog: run.audioLog, now: run.clock.now })
  const page = new URL(url).pathname.split('/').at(-1)?.replace('.html', '')
  installClaude(win, {
    completionsKey: `${page}-completions-v1`,
    playerKey: 'all-lights-green-player-v1',
    downloads: run.downloads,
  })
  win.document.write(html)
  return run
}
