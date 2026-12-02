import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { poke } from './poke'

describe('poke', () => {
  const cases = [
    { name: 'the auditor', wx: 330, wy: 110, reg: { x: 326, home: 1, tx: 326, st: 1, t: 0 } },
    { name: 'Pip', wx: 284, wy: 75, reg: null },
    { name: 'the duck', wx: 65, wy: 108, reg: null },
    { name: 'Kevin, moved', wx: 552, wy: 120, reg: null },
    { name: 'the duck again, past its last line', wx: 65, wy: 108, reg: null, times: 5 },
    { name: 'nothing', wx: 250, wy: 140, reg: null },
  ]
  it.each(cases)("answers a tap as the original's poke does: $name", ({ wx, wy, reg, times = 1 }) => {
    const save = {
      screen: 'room',
      x: 300,
      done: {},
      q: {},
      met: {},
      snd: true,
      reg: { wall: 0, plant: 1, star: 0, top: 0, label: 0, clock: 0, n: 0 },
    }
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['poke'] })
    original.inside(`S = ${JSON.stringify(save)}; reg = ${JSON.stringify(reg)}; ax = 284; ay0 = 70`)
    const { game, audioLog } = testGame({ save })
    Object.assign(game.room, { reg, ax: 284, ay0: 70 })
    for (let tap = 0; tap < times; tap++) {
      expect(poke(game, wx, wy)).toBe(original.exports.poke(wx, wy))
      expect(document.getElementById('sub')?.innerHTML).toBe(
        original.inside("document.getElementById('sub').innerHTML"),
      )
    }
    expect(audioLog).toEqual(original.run.audioLog)
  })
})
