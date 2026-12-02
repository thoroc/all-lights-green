import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { auditorWalksIn } from './auditor-walks-in'

describe('auditorWalksIn', () => {
  it('walks the auditor towards its spot, then makes the next change, saves it and says so', () => {
    const { game, stored } = testGame({ save: { screen: 'room', done: {}, q: {}, met: { 0: 1 }, x: 300 } })
    const auditor = { x: 330, home: 1, tx: 326, st: 0, t: 0 }
    auditorWalksIn(game, auditor, 1000, 0.01)
    expect(auditor.x).toBeCloseTo(329.15)
    auditor.x = 327
    auditorWalksIn(game, auditor, 2000, 0.01)
    expect(auditor).toEqual({ x: 327, home: 1, tx: 326, st: 1, t: 2000 })
    expect(JSON.parse(stored()).reg).toMatchObject({ wall: 1, n: 1 })
    expect(document.getElementById('sub')?.textContent?.startsWith('THE AUDITOR')).toBe(true)
  })
})
