import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { newRound } from '../round'
import { markPicks } from './mark-picks'

describe('markPicks', () => {
  it('counts wrong picks and missed ones, unpicking each wrong pick with its reason', () => {
    const { game } = testGame()
    const items = game.config.stations[0]?.items ?? []
    const round = { ...newRound(game, { x: 0, d: 0, name: '' }), sel: { 0: true, 1: true, 2: true }, why: { 4: 'old' } }
    const wanted = [0, 1, 2].filter(k => items[k]?.[1])
    const counts = markPicks(round, items)
    expect(counts.wrong).toBe(3 - wanted.length)
    expect(counts.missed).toBe(items.filter((item, k) => item[0] != null && item[1] && k > 2).length)
    expect(Object.keys(round.why).map(Number)).toEqual([0, 1, 2].filter(k => !items[k]?.[1]))
    expect(round.sel as unknown).toEqual(Object.fromEntries([0, 1, 2].map(k => [k, Boolean(items[k]?.[1])])))
  })
})
