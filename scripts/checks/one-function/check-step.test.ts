import { describe, expect, it } from 'bun:test'
import { checkStep } from './check-step'

describe('checkStep', () => {
  const base = { exported: [] as string[], local: [] as string[], calls: 1, reExportsOnly: false }
  it('passes one registration', () => expect(checkStep(base)).toEqual([]))
  it('fails two registrations', () =>
    expect(checkStep({ ...base, calls: 2 })).toEqual(['a step module holds exactly one registration, found 2']))
  it('fails a helper function', () =>
    expect(checkStep({ ...base, local: ['helper'] })).toEqual(['a step module holds no function (helper)']))
})
