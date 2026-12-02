import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { csvCell } from './csv-cell'

describe('csvCell', () => {
  it.each(['participant_001', 'say "hi"', '=SUM(A1)', '+1', '-2', '@x', '\tx', 981, 'Head of Basement'])(
    "quotes a CSV cell, defusing a formula, as the original's csvCell: %p",
    value => {
      const { exports } = loadOriginal({ page: 'basement-bootcamp.html', names: ['csvCell'] })
      expect(csvCell(value)).toBe(exports.csvCell(value))
    },
  )
})
