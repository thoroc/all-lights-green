import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { greyGroundSweater } from './grey-ground-sweater'

describe('greyGroundSweater', () => {
  const original = loadOriginal({ page: 'ground-control.html', names: ['REG'], storage: groundLock })
  it.each([0, 1, 2, 3])("changes the room and says what the original's auditor event 4 does, from %i", start => {
    const reg = {
      wall: start,
      plant: start,
      star: start % 2,
      top: start,
      label: start % 2,
      clock: start,
      n: 0,
      sky: start,
      zero: start,
      vis: start,
    }
    original.inside(`S.reg = ${JSON.stringify(reg)}`)
    const line = original.exports.REG[4]()
    const ported = { ...reg }
    expect(greyGroundSweater(ported)).toBe(line)
    expect(ported).toEqual(JSON.parse(JSON.stringify(original.inside('S.reg'))))
  })
})
