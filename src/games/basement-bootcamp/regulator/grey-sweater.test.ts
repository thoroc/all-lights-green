import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../../fixtures/oracle'
import { greySweater } from './grey-sweater'

describe('greySweater', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['REG'] })
  it.each([0, 1, 2])("changes the room and says what the original's auditor event 3 does, from %i", start => {
    const reg = { wall: start, plant: start, star: start % 2, top: start, label: start % 2, clock: start, n: 0 }
    original.inside(`S.reg = ${JSON.stringify(reg)}`)
    const line = original.exports.REG[3]()
    const ported = { ...reg }
    expect(greySweater(ported)).toBe(line)
    expect(ported).toEqual(JSON.parse(JSON.stringify(original.inside('S.reg'))))
  })
})
