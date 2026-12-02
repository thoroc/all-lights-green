import { describe, expect, it } from 'bun:test'
import { recordingContext } from '../../../fixtures/fakes'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { certificatePng } from './certificate-png'

describe('certificatePng', () => {
  it.each([
    { name: '', q: {} },
    { name: 'participant_001', q: { prompt: 1, plan: 1 } },
    { name: 'A name long enough that it has to shrink to fit on the certificate line', q: {} },
  ])("draws the certificate with the original's calls, in order, and gives the PNG's bytes: %o", ({ name, q }) => {
    const done = {
      prompt: 100,
      clear: 93,
      plan: 80,
      spec: 75,
      allow: 94,
      data: 25,
      trap: 94,
      label: 100,
      reply: 75,
      merge: 60,
    }
    const save = { screen: 'cert', x: 940, done, q, met: {}, name, bonus: 25 }
    const { inside, run } = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
    inside(`S = ${JSON.stringify(save)}`)
    run.canvasLog.length = 0
    const want = Array.from(inside('certPNG()') as Uint8Array)
    const tagless = (lines: string[]) => lines.map(line => line.replace(/^\w+\./, ''))
    const wantLog = tagless(run.canvasLog)
    const { game, time } = testGame({ save })
    Object.assign(game.save, save)
    time.now = Date.UTC(2026, 11, 1, 10)
    const log: string[] = []
    const canvas = {
      width: 0,
      height: 0,
      getContext: () => recordingContext(log, 'cert', null),
      toDataURL: () => `data:image/png;base64,${btoa('FAKE')}`,
    }
    const bytes = certificatePng({ ...game, doc: { createElement: () => canvas } as unknown as Document })
    expect([Array.from(bytes), canvas.width, canvas.height]).toEqual([want, 1400, 990])
    expect(tagless(log)).toEqual(wantLog)
    expect(wantLog.length).toBeGreaterThan(30)
  })
  it('throws when the browser cannot draw it, so the screen can say so', () => {
    const { game } = testGame()
    const canvas = { getContext: () => null }
    expect(() => certificatePng({ ...game, doc: { createElement: () => canvas } as unknown as Document })).toThrow()
  })
})
