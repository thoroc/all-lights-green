import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { testGame } from '../../../../fixtures/games'
import { loadOriginal, originalSnippet } from '../../../../fixtures/oracle'
import { drawGroundCrew } from './draw-ground-crew'

describe('drawGroundCrew', () => {
  const piece = originalSnippet('ground-control.html', '[[14, ', 'ol(ax - 10, ay0 - 7')
  it.each([
    { tick: 0, ts: 1000, still: false, dir: 1, vis: 0 },
    { tick: 3, ts: 2600, still: false, dir: -1, vis: 1 },
    { tick: 5, ts: 9100, still: true, dir: 1, vis: 2 },
  ])("draws Pip's two crew members behind it as the original's draw: %o", ({ tick, ts, still, dir, vis }) => {
    const { inside, run } = loadOriginal({ page: 'ground-control.html', names: [], storage: groundLock })
    inside(`tick = ${tick}; cam = 40; still = ${still}; ax = 160; dir = ${dir}; S.reg.vis = ${vis}`)
    run.canvasLog.length = 0
    inside(`var ts = ${ts}; ${piece}`)
    const { game, log } = testGame({ still })
    Object.assign(game.room.view, { tick, cam: 40 })
    Object.assign(game.room, { ax: 160, dir })
    game.save.reg = { ...game.save.reg, vis }
    drawGroundCrew(game, ts)
    expect(log).toEqual(run.canvasLog)
  })
})
