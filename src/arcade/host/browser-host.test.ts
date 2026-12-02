import { describe, expect, it } from 'bun:test'
import { Window as HappyWindow } from 'happy-dom'
import { installLinkDownloads } from '../../../fixtures/replay'
import { browserHost } from './browser-host'

describe('browserHost', () => {
  it("passes timers, frames and the clock through to the window's own", () => {
    const calls: string[] = []
    const win = {
      setTimeout: (_run: () => void, ms: number) => (calls.push(`timeout ${ms}`), 1),
      clearTimeout: (id: number) => calls.push(`clear ${id}`),
      setInterval: (_run: () => void, ms: number) => (calls.push(`interval ${ms}`), 2),
      requestAnimationFrame: () => (calls.push('frame'), 3),
      performance: { now: () => 42 },
      Date: { now: () => 1000 },
      Math: { random: () => 0.25 },
    } as unknown as Window
    const host = browserHost(win)
    expect([
      host.setTimeout(() => undefined, 10),
      host.setInterval(() => undefined, 150),
      host.requestFrame(() => undefined),
    ]).toEqual([1, 2, 3])
    host.clearTimeout(1)
    expect([host.now(), host.dateNow(), host.random()]).toEqual([42, 1000, 0.25])
    expect(calls).toEqual(['timeout 10', 'interval 150', 'frame', 'clear 1'])
  })
  it('downloads a file as a Blob behind a link with its name, as a browser saves one', () => {
    const win: any = new HappyWindow({ url: 'https://alg.test/game.html' })
    const downloads: string[] = []
    installLinkDownloads(win, downloads)
    browserHost(win).download('cert.png', new Uint8Array([137, 80]))
    browserHost(win).download('list.csv', 'Name\r\n')
    expect(downloads).toEqual(['cert.png 137,80', 'list.csv Name\r\n'])
    expect(win.document.querySelectorAll('a')).toHaveLength(0)
  })
  it('posts a body to an address as JSON and says whether the address took it', async () => {
    const sent: string[] = []
    const answering = (ok: boolean | Error) =>
      ({
        fetch: async (url: string, init: RequestInit) => {
          sent.push(`${init.method} ${url} ${JSON.stringify(init.headers)} ${String(init.body)} ${init.keepalive}`)
          if (ok instanceof Error) throw ok
          return { ok }
        },
      }) as unknown as Window
    expect(await browserHost(answering(true)).post('https://records.test/in', '{"a":1}')).toBe(true)
    expect(await browserHost(answering(false)).post('https://records.test/in', '{}')).toBe(false)
    expect(await browserHost(answering(new Error('offline'))).post('https://records.test/in', '{}')).toBe(false)
    expect(sent[0]).toBe('POST https://records.test/in {"Content-Type":"application/json"} {"a":1} true')
  })
  it("makes a new audio context from the browser's own, falling back to the webkit prefix, or says there is none", () => {
    const made: string[] = []
    const Standard = function () {
      made.push('standard')
    }
    const Webkit = function () {
      made.push('webkit')
    }
    browserHost({ AudioContext: Standard } as unknown as Window).audio()
    browserHost({ webkitAudioContext: Webkit } as unknown as Window).audio()
    expect(made).toEqual(['standard', 'webkit'])
    expect(() => browserHost({} as Window).audio()).toThrow('no audio')
  })
})
