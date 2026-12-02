import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { yay } from './yay'

describe('yay', () => {
  it("plays two rising notes 80 ms apart, as the original's yay does", () => {
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['yay'] })
    original.inside('S.snd = true')
    original.exports.yay()
    original.run.clock.advance(80)
    const { game, audioLog, time, timers } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, snd: true } })
    yay(game)
    expect(timers.at(-1)?.ms).toBe(80)
    time.now = 80
    timers.at(-1)?.run()
    expect(audioLog).toEqual(original.run.audioLog)
  })
})
