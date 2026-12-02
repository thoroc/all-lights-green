import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../../fixtures/games'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { openStation } from '../../../arcade'

describe('openLift', () => {
  it("opens the lift from its station, the player at it and keys let go, without saving, as the original's door", () => {
    const save = {
      screen: 'room',
      x: 880,
      done: {},
      q: {},
      met: {},
      miss: {},
      flag: {},
      ask: {},
      bonus: 0,
      hi: 1,
      snd: false,
      cur: 0,
    }
    const { inside } = loadOriginal({ page: 'ground-control.html', names: [], storage: groundLock })
    const want = inside(
      `S = ${JSON.stringify(save)}; keys = { l: 1, r: 0 }; openSt(7); [S.screen, S.x, keys, localStorage.getItem('ground-control-v1')]`,
    )
    const { game, stored } = testGame({ page: 'ground-control', save })
    Object.assign(game.save, save)
    game.room.keys = { l: 1, r: 0 }
    openStation(game, 7)
    const [screen, x, keys] = JSON.parse(JSON.stringify(want)) as [string, number, object]
    expect([game.save.screen, game.save.x, game.room.keys, JSON.parse(stored()).screen]).toEqual([
      screen,
      x,
      keys,
      'room',
    ])
  })
})
