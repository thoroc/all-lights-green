import { describe, expect, it } from 'bun:test'
import { checkSupport } from './check-support'

describe('checkSupport', () => {
  const base = { exported: [] as string[], local: [] as string[], calls: 1, reExportsOnly: false }
  it('passes one setup call', () => expect(checkSupport(base)).toEqual([]))
  it('fails two calls', () =>
    expect(checkSupport({ ...base, calls: 2 })).toEqual(['a support module holds at most one call, found 2']))
  it('fails a function', () =>
    expect(checkSupport({ ...base, local: ['setUp'] })).toEqual(['a support module holds no function (setUp)']))
})
