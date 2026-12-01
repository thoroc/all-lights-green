import { describe, expect, it } from 'bun:test'
import { browserContext } from './browser-context'

describe('browserContext', () => {
  it("reads the page's document, storage, address and motion setting", () => {
    const context = browserContext(window)
    expect([context.root, context.storage, context.search, typeof context.reducedMotion]).toEqual([
      document,
      localStorage,
      window.location.search,
      'boolean',
    ])
  })
  it('schedules with setInterval and stops with clearInterval', async () => {
    let ticks = 0
    const stop = browserContext(window).schedule(() => {
      ticks += 1
    }, 5)
    await Bun.sleep(30)
    stop()
    const seen = ticks
    await Bun.sleep(20)
    expect(seen).toBeGreaterThan(0)
    expect(ticks).toBe(seen)
  })
})
