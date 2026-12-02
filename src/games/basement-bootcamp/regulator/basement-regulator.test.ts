import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../../fixtures/oracle'
import { BASEMENT_PIP_AFTER_AUDITOR, BASEMENT_REGULATOR_EVENTS } from './basement-regulator'

describe('the basement auditor', () => {
  it("makes the original's six changes, and Pip says the original's lines after", () => {
    const { exports, inside } = loadOriginal({ page: 'basement-bootcamp.html', names: ['REG'] })
    expect(BASEMENT_REGULATOR_EVENTS).toHaveLength(exports.REG.length)
    expect(BASEMENT_PIP_AFTER_AUDITOR).toEqual(JSON.parse(JSON.stringify(inside('PIPREG'))))
  })
})
