import { describe, expect, it } from 'bun:test'
import { checkBarrel } from './check-barrel'

describe('checkBarrel', () => {
  const base = { exported: [] as string[], local: [] as string[], calls: 0, reExportsOnly: true }
  it('passes re-exports only', () => expect(checkBarrel(base)).toEqual([]))
  it('fails anything else', () =>
    expect(checkBarrel({ ...base, reExportsOnly: false })).toEqual(['a barrel holds re-exports only']))
})
