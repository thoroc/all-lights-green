import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { newRound } from './new-round'

describe('newRound', () => {
  it.each([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])("starts a round at station %i as the original's newG", place => {
    const draws = [0.9, 0.1, 0.5, 0.33, 0.75, 0.2, 0.6, 0.05, 0.95, 0.42, 0.18, 0.71]
    const { inside } = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
    const want = inside(
      `var d = ${JSON.stringify(draws)}, n = 0; Math.random = function () { return d[n++ % d.length]; };
       Date.now = function () { return 5000; }; newG(ST[${place}])`,
    ) as { deck: unknown[] | null }
    const { game, time } = testGame()
    let n = 0
    game.host.random = () => draws[n++ % draws.length] ?? 0
    time.now = 5000
    const station = game.config.stations[place]
    if (!station) throw new Error(`no station ${place}`)
    const { deck, ...rest } = JSON.parse(JSON.stringify(want)) as { deck: unknown[] | null }
    expect(newRound(game, station) as unknown).toEqual({
      ...rest,
      cards: station.kind === 'sort' ? deck : [],
      order: station.kind === 'order' ? deck : [],
    })
  })
})
