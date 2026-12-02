import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { GROUND_FINE_PRINT } from './fine-print'

describe('GROUND_FINE_PRINT', () => {
  it("is the original's small print", () => {
    const { inside } = loadOriginal({ page: 'ground-control.html', names: [], storage: groundLock })
    expect(GROUND_FINE_PRINT).toBe(inside('FINE') as string)
  })
})
