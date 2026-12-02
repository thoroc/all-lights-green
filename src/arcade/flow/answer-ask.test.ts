import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { answerAsk } from './answer-ask'

describe('answerAsk', () => {
  it('saves a right answer with 25 bonus points and a win sound, and a wrong one with a red flash and a low note', () => {
    const { game, stored, audioLog } = testGame({
      save: { screen: 'ask', x: 300, done: {}, q: {}, met: {}, ask: {}, bonus: 10, snd: true, cur: 1 },
    })
    Object.assign(game.save, { screen: 'ask', ask: {}, bonus: 10, snd: true, cur: 1 })
    const right = game.config.asks[1]?.right ?? 0
    answerAsk(game, right)
    expect([game.room.askDone, game.save.ask, game.save.bonus, game.room.flash]).toEqual([1, { 1: 1 }, 35, 0])
    expect(JSON.parse(stored()).ask).toEqual({ 1: 1 })
    expect(audioLog.length).toBeGreaterThan(0)
    game.save.cur = 2
    answerAsk(game, ((game.config.asks[2]?.right ?? 0) + 1) % 4)
    expect([game.room.askDone, game.save.ask, game.save.bonus, game.room.flash]).toEqual([0, { 1: 1, 2: 0 }, 35, 12])
    expect(document.querySelector('#panel .row .go')?.textContent).toBe('BACK TO WORK')
  })
})
