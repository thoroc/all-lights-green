import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { groundLock } from '../../../fixtures/journeys'
import { loadOriginal } from '../../../fixtures/oracle'
import { drawRoom } from './draw-room'

describe('drawRoom', () => {
  const base = { done: {}, q: {}, met: {}, miss: {}, flag: {}, ask: {}, bonus: 0, hi: 1, name: '', snd: false, cur: 0 }
  const reg = { wall: 1, plant: 2, star: 1, top: 1, label: 1, clock: 1, n: 3 }
  const cases = [
    { name: 'title', ts: 3000, still: false, save: { ...base, screen: 'title', x: 62, reg }, room: {} },
    {
      name: 'room, mid-walk, flash, shake and the auditor',
      ts: 5000,
      still: false,
      save: { ...base, screen: 'room', x: 300.4, reg, met: { 0: 1, 1: 1 }, done: { prompt: 100, clear: 90 } },
      room: {
        tick: 1,
        ax: 280.2,
        walking: true,
        dir: -1,
        flash: 2,
        shake: 3,
        reg: { x: 330, home: 1, tx: 326, st: 0, t: 0 },
      },
    },
    {
      name: 'intro',
      ts: 3000,
      still: false,
      save: { ...base, screen: 'intro', x: 62, reg },
      room: { intro0: 0, icam: 100 },
    },
    {
      name: 'intro ending',
      ts: 9000,
      still: false,
      save: { ...base, screen: 'intro', x: 62, reg, hi: 0 },
      room: { intro0: 0 },
    },
    {
      name: 'reduced motion, every job done',
      ts: 7000,
      still: true,
      save: {
        ...base,
        screen: 'room',
        x: 930,
        reg,
        met: { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1 },
        done: { prompt: 1, clear: 1, plan: 1, spec: 1, allow: 1, data: 1, trap: 1, label: 1, reply: 1, merge: 1 },
      },
      room: { tick: 9, ax: 900, reg: { x: 904, home: -1, tx: 904, st: 1, t: 0 } },
    },
  ]
  it("draws the game's crew between Pip's shadow and Pip, and the game's own light", () => {
    const layers: string[] = []
    const { game, log } = testGame({
      save: { ...base, screen: 'room', x: 300, reg },
      config: {
        drawCrew: ({ room }) => void room.view.main.fillText('crew', 0, 0),
        drawLight: () => void layers.push('light'),
      },
    })
    game.room.ax = 300
    drawRoom(game, 1000)
    const crew = log.indexOf('c0.fillText(crew,0,0)')
    expect(log[crew - 1]).toBe('c0.fillRect(' + (game.room.ax - 5 - game.room.view.cam) + ',131,10,1)')
    expect(log.slice(crew + 1).some(line => line.startsWith('c1.'))).toBe(true)
    expect(layers).toEqual(['light'])
  })
  it.each(cases)("draws the whole frame as the original's draw does: $name", ({ ts, still, save, room }) => {
    const original = loadOriginal({
      page: 'basement-bootcamp.html',
      names: ['draw'],
      storage: { 'basement-bootcamp-v3': JSON.stringify(save) },
    })
    const { tick = 0, ...state } = room as { tick?: number } & Record<string, unknown>
    original.inside(`S = ${JSON.stringify(save)}; still = ${still}; tick = ${tick}`)
    for (const [field, value] of Object.entries(state)) original.inside(`${field} = ${JSON.stringify(value)}`)
    original.run.canvasLog.length = 0
    original.exports.draw(ts)
    const { game, log } = testGame({ save, still })
    Object.assign(game.save, save)
    game.room.view.tick = tick
    Object.assign(game.room, state)
    drawRoom(game, ts)
    expect(log).toEqual(original.run.canvasLog)
    expect([game.room.flash, game.room.shake, game.room.icam, game.save.screen]).toEqual([
      original.inside('flash'),
      original.inside('shake'),
      original.inside('icam'),
      original.inside('S.screen'),
    ])
  })
  it.each([
    { ts: 3000, tick: 1, x: 120, met: { 0: 1 }, sky: 0, vis: 0 },
    { ts: 8100, tick: 4, x: 610, met: { 0: 1, 1: 1, 2: 1 }, sky: 1, vis: 1 },
  ])("draws Ground Control's whole frame as its original's draw does: %o", ({ ts, tick, x, met, sky, vis }) => {
    const changes = { wall: 1, plant: 2, star: 1, top: 0, label: 1, clock: 1, n: 3, sky, zero: 1, vis }
    const save = { ...base, screen: 'room', x, met, reg: changes }
    const storage = { ...groundLock, 'ground-control-v1': JSON.stringify(save) }
    const original = loadOriginal({ page: 'ground-control.html', names: ['draw'], storage })
    original.inside(`S = ${JSON.stringify(save)}; tick = ${tick}; ax = ${x - 20}`)
    original.run.canvasLog.length = 0
    original.exports.draw(ts)
    const { game, log } = testGame({ page: 'ground-control', save })
    Object.assign(game.save, save)
    game.room.view.tick = tick
    game.room.ax = x - 20
    drawRoom(game, ts)
    expect(log).toEqual(original.run.canvasLog)
  })
})
