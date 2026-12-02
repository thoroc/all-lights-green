import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { colleagueSays } from './colleague-says'

describe('colleagueSays', () => {
  it("picks the original's lines: done and the reaction, the wait, the next idle line in turn, or the intro", () => {
    const { game } = testGame({ save: { screen: 'talk', x: 62, done: {}, q: {}, met: {} } })
    const agnes = game.config.colleagues[0]
    if (!agnes) throw new Error('the basement has no first colleague')
    game.save.cur = 0
    expect(colleagueSays(game, { open: true, finished: true })).toEqual([agnes.done, 'Not one wasted cup. Suspicious.'])
    expect(colleagueSays(game, { open: false, finished: false })).toEqual([agnes.wait])
    expect(colleagueSays(game, { open: true, finished: false })).toEqual(agnes.intro)
    game.save.met = { 0: 1 }
    const idle = agnes.idle
    expect([1, 2, 3, 4].flatMap(() => colleagueSays(game, { open: true, finished: false }))).toEqual(
      [0, 1, 2, 3].map(each => idle[each % idle.length] ?? ''),
    )
    expect(game.room.talkLines).toBe(4)
  })
  it("falls back to the colleague's own lines when the game has no reaction for them", () => {
    const { game } = testGame({ save: { screen: 'talk', x: 62, done: {}, q: {}, met: {} }, config: { reactions: [] } })
    game.save.cur = 0
    game.save.miss = { prompt: 2 }
    const colleague = { ...game.config.colleagues[0]!, rs: ['prompt'], bad: 'You made %.', good: 'None.' }
    game.config.colleagues = [colleague]
    expect(colleagueSays(game, { open: true, finished: true })).toEqual([colleague.done, 'You made 2 mistakes.'])
  })
})
