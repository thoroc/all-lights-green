import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../../fixtures/oracle'
import { BASEMENT_FINE_PRINT } from './fine-print'

describe('BASEMENT_FINE_PRINT', () => {
  it("is the original's small print", () => {
    const { inside } = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
    expect(BASEMENT_FINE_PRINT).toBe(inside('FINE') as string)
  })
})
