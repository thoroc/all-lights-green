import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { GROUND_PIP_AFTER_AUDITOR, GROUND_REGULATOR_EVENTS } from './ground-regulator'

describe('the Ground Control auditor', () => {
  it("makes the original's seven changes, and Pip says the original's lines after", () => {
    const { exports, inside } = loadOriginal({ page: 'ground-control.html', names: ['REG'], storage: groundLock })
    expect(GROUND_REGULATOR_EVENTS).toHaveLength(exports.REG.length)
    expect(GROUND_PIP_AFTER_AUDITOR).toEqual(JSON.parse(JSON.stringify(inside('PIPREG'))))
  })
})
