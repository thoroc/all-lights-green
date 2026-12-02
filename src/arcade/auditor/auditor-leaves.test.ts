import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { auditorLeaves } from './auditor-leaves'

describe('auditorLeaves', () => {
  it('walks the auditor off, then forgets it, sets its next visit 45 to 70 seconds on, and has Pip comment', () => {
    const { game, time } = testGame({ save: { screen: 'room', done: {}, q: {}, met: { 0: 1 }, x: 300 } })
    game.room.view.cam = 140
    const auditor = { x: 470, home: 1, tx: 326, st: 2, t: 0 }
    game.room.reg = auditor
    auditorLeaves(game, auditor, 1000, 0.01)
    expect([auditor.x, game.room.reg]).toEqual([470.85, auditor])
    time.random = 0.5
    auditorLeaves(game, { ...auditor, x: 481 }, 2000, 0.01)
    expect(game.room.reg).toBeNull()
    expect([game.room.regNext, game.room.pipLines]).toEqual([59500, 1])
    expect(document.getElementById('sub')?.textContent).toBe(`PIP${game.config.pipAfterAuditor[0]}`)
  })
})
