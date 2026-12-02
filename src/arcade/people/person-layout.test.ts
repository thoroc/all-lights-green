import { describe, expect, it } from 'bun:test'
import { personLayout } from './person-layout'

describe('personLayout', () => {
  it('stands a person facing right with both legs down and arms still', () => {
    expect(personLayout(100, 0, 1, false, 0)).toEqual({
      y: 132,
      l1: 10,
      l2: 10,
      sw: 0,
      bx: -1,
      toe: 1,
      backArm: 94,
      frontArm: 101,
      hairSide: 95,
      pupil: 102,
    })
  })
  it('lifts one leg and swings the arms while walking, mirrored when facing left, raised by dy', () => {
    expect(personLayout(100, 1, -1, true, 3)).toEqual({
      y: 129,
      l1: 8,
      l2: 10,
      sw: 1,
      bx: 0,
      toe: 0,
      backArm: 104,
      frontArm: 97,
      hairSide: 103,
      pupil: 97,
    })
    expect(personLayout(100, 0, 1, true, undefined)).toMatchObject({ l1: 10, l2: 8, sw: -1 })
  })
})
