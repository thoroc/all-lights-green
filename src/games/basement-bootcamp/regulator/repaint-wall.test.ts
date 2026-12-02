import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../../fixtures/oracle'
import { repaintWall } from './repaint-wall'

describe('repaintWall', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['REG'] })
  it.each([0, 1, 2])("changes the room and says what the original's auditor event 0 does, from %i", start => {
    const reg = { wall: start, plant: start, star: start % 2, top: start, label: start % 2, clock: start, n: 0 }
    original.inside(`S.reg = ${JSON.stringify(reg)}`)
    const line = original.exports.REG[0]()
    const ported = { ...reg }
    expect(repaintWall(ported)).toBe(line)
    expect(ported).toEqual(JSON.parse(JSON.stringify(original.inside('S.reg'))))
  })
})
