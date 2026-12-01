import { describe, expect, it } from 'bun:test'
import { checkEntry } from './check-entry'

describe('checkEntry', () => {
  const base = { exported: [] as string[], local: [] as string[], calls: 3, reExportsOnly: false }
  it('passes an entry that only calls', () => expect(checkEntry(base)).toEqual([]))
  it('fails a function in an entry', () =>
    expect(checkEntry({ ...base, local: ['run'] })).toEqual(['an entry module holds no function (run)']))
})
