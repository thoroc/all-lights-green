import { describe, expect, it } from 'bun:test'
import { hz } from '../../../arcade'
import { addLeadNote } from './add-lead-note'
import { OFFICE_FUNK } from './office-funk'
import type { TuneEvent } from './tune'

describe('addLeadNote', () => {
  it('holds a note through the holds after it, and adds a harmony a third below on the second pass when asked', () => {
    const added: [number, TuneEvent][] = []
    const add = (k: number, event: TuneEvent) => void added.push([k, event])
    const tune = { ...OFFICE_FUNK, harm: true }
    addLeadNote(add, { tune, line: '1--.', i: 0, k: 5, pass: 1, st: 0.125, degree: [0, 0] })
    addLeadNote(add, { tune, line: '3...', i: 0, k: 9, pass: 1, st: 0.125, degree: [2, 1] })
    expect(added).toEqual([
      [5, ['n', hz(64), 3 * 0.125 * 0.95, 'square', 0.017]],
      [5, ['n', hz(64 + (OFFICE_FUNK.sc[5] ?? 0) - 12), 3 * 0.125 * 0.95, 'square', 0.008]],
      [9, ['n', hz(64 + (OFFICE_FUNK.sc[2] ?? 0) + 12), 0.125 * 0.95, 'square', 0.017]],
      [9, ['n', hz(64 + (OFFICE_FUNK.sc[0] ?? 0) + 12), 0.125 * 0.95, 'square', 0.008]],
    ])
  })
})
