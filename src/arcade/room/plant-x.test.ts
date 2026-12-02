import { describe, expect, it } from 'bun:test'
import { plantX } from './plant-x'

describe('plantX', () => {
  it('walks the plant along the list, round again after the last place', () => {
    expect([0, 1, 3, 4].map(moves => plantX(moves, [293, 552, 742, 18]))).toEqual([293, 552, 18, 293])
  })
})
