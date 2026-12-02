import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { newRound } from '../round'
import { openStation } from './open-station'

describe('openStation', () => {
  it('says who to talk to first at a station whose colleague the player has not met', () => {
    const { game } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, x: 300 } })
    openStation(game, 2)
    expect(document.getElementById('hint')?.textContent).toBe('Locked. Talk to Bartek first.')
    expect(game.save.screen).toBe('room')
  })
  it("opens the way out with the game's own door", () => {
    const opened: number[] = []
    const { game } = testGame({
      save: { screen: 'room', done: {}, q: {}, met: {}, x: 940 },
      config: { openDoor: () => void opened.push(1) },
    })
    openStation(game, 10)
    expect(opened).toEqual([1])
  })
  it('opens a met station, the player stopped at it and the keys let go', () => {
    const { game, stored } = testGame({ save: { screen: 'room', done: {}, q: {}, met: { 0: 1 }, x: 80 } })
    game.room.keys = { l: 1, r: 1 }
    openStation(game, 1)
    expect([game.save.screen, game.save.cur, game.save.x, game.room.keys]).toEqual(['game', 1, 150, { l: 0, r: 0 }])
    expect(JSON.parse(stored()).screen).toBe('game')
    expect(game.round).toEqual(newRound(game, game.config.stations[1] ?? { x: 0, d: 0, name: '' }))
  })
})
