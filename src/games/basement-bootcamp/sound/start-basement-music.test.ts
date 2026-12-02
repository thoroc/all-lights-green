import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../../fixtures/games'
import { startBasementMusic } from './start-basement-music'

describe('startBasementMusic', () => {
  it('plays the next step of the theme every 150 ms, as the original sets it going on load', () => {
    const { game, timers } = testGame()
    startBasementMusic(game)
    expect(timers.map(timer => [timer.ms, timer.every])).toEqual([[150, true]])
    timers[0]?.run()
    expect(game.sound.step).toBe(0)
  })
})
