import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { dayMonthYear } from './day-month-year'

describe('dayMonthYear', () => {
  it.each(['2026-11-20T09:00:00.000Z', '2027-01-09T23:30:00.000Z', '', 'not a date'])(
    "writes a stored date as DD-MM-YYYY, or nothing when it is not one, as the original's dmy: %p",
    iso => {
      const { exports } = loadOriginal({ page: 'basement-bootcamp.html', names: ['dmy'] })
      expect(dayMonthYear(iso)).toBe(exports.dmy(iso))
    },
  )
})
