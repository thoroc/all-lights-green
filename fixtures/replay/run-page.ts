import { Window } from 'happy-dom'
import { fakeClock, seededRandom } from '../fakes'
import type { FakeClock } from '../fakes'
import { installClaude } from './install-claude'
import { installBrowserText } from './install-browser-text'
import { installDevice } from './install-device'
import { installLinkDownloads } from './install-link-downloads'
import type { Device } from './install-device'
import { installMedia } from './install-media'
import { installTime } from './install-time'

export type PageRun = { win: any; clock: FakeClock; canvasLog: string[]; audioLog: string[]; downloads: string[] }
export type PageSetup = { html: string; url: string; seed: number; storage: Record<string, string>; device?: Device }

// Runs a game page with every source of difference faked: time stands at 01-12-2026 10:00 UTC until the clock is
// advanced, random numbers come from the seed, and canvas, sound and downloads (through the stub or
// a link) are recorded. The page is written into
// a window rather than navigated to, because happy-dom's navigation never completes once the timers are faked.
// Completion records are kept under "<page name>-completions-v1", the player id under "all-lights-green-player-v1".
// The canvas log is emptied as each animation frame starts, so it holds the latest frame and what was drawn after it:
// a long wait draws thousands of frames, and keeping them all costs gigabytes. Text set as a number is written as a
// browser writes it (see installBrowserText).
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
  win.requestAnimationFrame = (draw: (ts: number) => void) =>
    run.clock.requestFrame(ts => {
      run.canvasLog.length = 0
      draw(ts)
    })
  installBrowserText(win)
  installDevice(win, device ?? { reducedMotion: false, sceneWidth: 0 })
  installMedia(win, { canvasLog: run.canvasLog, audioLog: run.audioLog, now: run.clock.now })
  const page = new URL(url).pathname.split('/').at(-1)?.replace('.html', '')
  installClaude(win, {
    completionsKey: `${page}-completions-v1`,
    playerKey: 'all-lights-green-player-v1',
    downloads: run.downloads,
  })
  installLinkDownloads(win, run.downloads)
  win.document.write(html)
  return run
}
