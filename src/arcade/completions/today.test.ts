import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { today } from './today'

describe('today', () => {
  it.each([Date.UTC(2026, 11, 1, 10), Date.UTC(2027, 0, 9, 23, 30)])(
    "writes the day as DD-MM-YYYY, as the original's today: %i",
    ms => {
      const { inside } = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
      expect(today(ms)).toBe(
        inside(`var RealDate = Date; Date = function () { return new RealDate(${ms}); }; today()`) as string,
      )
    },
  )
})
