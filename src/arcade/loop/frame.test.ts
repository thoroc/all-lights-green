import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { renderScreen } from '../screens'
import { frame } from './frame'

describe('frame', () => {
  it("walks, notices what is near, hints, animates, draws and asks for the next frame, as the original's frame", () => {
    const save = {
      screen: 'room',
      x: 62,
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
      reg: { wall: 0, plant: 0, star: 0, top: 0, label: 0, clock: 0, n: 0 },
    }
    const original = loadOriginal({
      page: 'basement-bootcamp.html',
      names: ['frame'],
      storage: { 'basement-bootcamp-v3': JSON.stringify(save) },
    })
    original.inside('keys.r = 1')
    const { game, log, frames } = testGame({ save })
    renderScreen(game)
    game.room.keys.r = 1
    const steps = [16, 32, 48, 64, 80, 96, 112, 128, 144, 160, 176, 192, 208]
    for (const ts of steps) {
      if (ts === 160) {
        original.inside('keys.r = 0')
        game.room.keys.r = 0
      }
      original.run.canvasLog.length = 0
      log.length = 0
      original.exports.frame(ts)
      frame(game, ts)
      expect([
        game.save.x,
        game.room.dir,
        game.room.near,
        game.room.walking,
        game.room.view.tick,
        game.room.ax,
      ]).toEqual([
        original.inside('S.x'),
        original.inside('dir'),
        original.inside('near'),
        original.inside('walking'),
        original.inside('tick'),
        original.inside('ax'),
      ])
      expect(document.getElementById('hint')?.textContent).toBe(
        original.inside("document.getElementById('hint').textContent"),
      )
      expect(log).toEqual(original.run.canvasLog)
    }
    expect(frames).toHaveLength(steps.length)
  })
  it('stays put away from the room', () => {
    const { game, frames } = testGame({ save: { screen: 'title', x: 62, done: {}, q: {}, met: {} } })
    game.room.keys.r = 1
    frame(game, 16)
    expect([game.save.x, game.room.walking]).toEqual([62, false])
    frames[0]?.(32)
    expect(frames).toHaveLength(2)
  })
})
