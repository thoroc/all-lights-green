import { describe, expect, it } from 'bun:test'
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
    } as unknown as Window
    const host = browserHost(win)
    expect([
      host.setTimeout(() => undefined, 10),
      host.setInterval(() => undefined, 150),
      host.requestFrame(() => undefined),
    ]).toEqual([1, 2, 3])
    host.clearTimeout(1)
    expect([host.now(), host.dateNow()]).toEqual([42, 1000])
    expect(calls).toEqual(['timeout 10', 'interval 150', 'frame', 'clear 1'])
  })
})
