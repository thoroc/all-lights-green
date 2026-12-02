import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { auditorArrives } from './auditor-arrives'

describe('auditorArrives', () => {
  it('sends the auditor in from off the side away from the far end, towards a spot 26 pixels from the player', () => {
    const { game } = testGame({ save: { screen: 'room', done: {}, q: {}, met: { 0: 1 }, x: 300 } })
    game.room.view.cam = 140
    auditorArrives(game)
    expect(game.room.reg).toEqual({ x: 476, home: 1, tx: 326, st: 0, t: 0 })
  })
})
