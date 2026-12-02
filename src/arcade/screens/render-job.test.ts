import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { renderJob } from './render-job'

describe('renderJob', () => {
  it('shows a job ranked once done, and walks to it when pressed', () => {
    const { game } = testGame({ save: { screen: 'room', x: 300, done: { prompt: 75 }, q: {}, met: { 0: 1 } } })
    const station = game.config.stations[0]!
    const job = renderJob(game, station, 0)
    expect(job.outerHTML).toBe(
      '<li><button class="done" type="button"><span>The terminal</span><span class="st">RANK B · 75</span><small>Say what done looks like</small></button></li>',
    )
    ;(job.querySelector('button') as HTMLButtonElement).click()
    expect([game.room.target, game.room.auto]).toEqual([85, 0])
  })
})
