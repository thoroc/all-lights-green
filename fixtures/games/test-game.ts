import { readFileSync } from 'node:fs'
import { createGame } from '../../src/arcade'
import type { Game, GameConfig, Host } from '../../src/arcade'
import { basementConfig, groundConfig } from '../../src/games'
import { recordingAudio } from '../fakes'
import { recordingView } from '../views'

export type TestTimer = { run: () => void; ms: number; every: boolean; cleared: number[] }
export type TestGame = {
  game: Game
  log: string[]
  audioLog: string[]
  downloads: string[]
  time: { now: number; random: number }
  timers: TestTimer[]
  frames: ((ts: number) => void)[]
  stored: () => string
  network: { ok: boolean; posts: string[] }
}
export type TestGameSetup = {
  page?: 'basement-bootcamp' | 'ground-control'
  save?: object
  still?: boolean
  config?: Partial<GameConfig>
}

// A game ready for a unit test, Basement Bootcamp unless Ground Control is asked for: its real page in the test document (without the font links the original puts
// in its body, which the test document would try to fetch), a recording view (its canvas 640 by 328, at the top left), a store holding the
// save given (or nothing), config overrides if any, and a host that records each timer (with the timer ids cleared
// before it was set) and each frame instead of running them, makes recording sound, and records each download as "name data" and each post as "url body", answering as network.ok says. Both clocks read time.now and random gives time.random (0 until a test sets them).
export const testGame = ({
  page: gamePage = 'basement-bootcamp',
  save,
  still = false,
  config = {},
}: TestGameSetup = {}): TestGame => {
  const base = gamePage === 'ground-control' ? groundConfig : basementConfig
  const page = readFileSync(new URL(`../../src/games/${gamePage}/index.html`, import.meta.url), 'utf8')
  document.body.innerHTML = page
    .slice(page.indexOf('<body>') + 6, page.indexOf(`<script src="${gamePage}.js"`))
    .replace(/<link[^>]*>/g, '')
    .replace(/<script[^>]*><\/script>/g, '')
  const { view, log } = recordingView(still)
  const canvas = view.main.canvas
  canvas.width = 640
  canvas.height = 328
  canvas.getBoundingClientRect = () => ({ left: 0, top: 0, width: 640, height: 328 }) as DOMRect
  const store = new Map<string, string>(save ? [[base.key, JSON.stringify(save)]] : [])
  const timers: TestTimer[] = []
  const audioLog: string[] = []
  const downloads: string[] = []
  const time = { now: 0, random: 0 }
  const frames: ((ts: number) => void)[] = []
  const network = { ok: true, posts: [] as string[] }
  let cleared: number[] = []
  const timer = (run: () => void, ms: number, every: boolean): number => {
    timers.push({ run, ms, every, cleared })
    cleared = []
    return timers.length
  }
  const host: Host = {
    setTimeout: (run, ms) => timer(run, ms, false),
    setInterval: (run, ms) => timer(run, ms, true),
    clearTimeout: id => cleared.push(id),
    requestFrame: run => frames.push(run),
    now: () => time.now,
    dateNow: () => time.now,
    audio: () => new (recordingAudio(audioLog, () => time.now))(),
    random: () => time.random,
    download: (name, data) => void downloads.push(`${name} ${String(data)}`),
    post: (url, body) => (network.posts.push(`${url} ${body}`), Promise.resolve(network.ok)),
  }
  const storage = {
    read: (key: string) => store.get(key) ?? null,
    write: (key: string, value: string) => void store.set(key, value),
  }
  const game = createGame({ doc: document, storage, host, config: { ...base, ...config }, view })
  return { game, log, audioLog, downloads, time, timers, frames, stored: () => store.get(base.key) ?? '', network }
}
