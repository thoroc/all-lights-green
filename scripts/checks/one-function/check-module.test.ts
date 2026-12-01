import { describe, expect, it } from 'bun:test'
import { checkModule } from './check-module'

describe('checkModule', () => {
  const base = { exported: [] as string[], local: [] as string[], calls: 0, reExportsOnly: false }
  it('hands a barrel to the barrel rule', () =>
    expect(checkModule('barrel', base)).toEqual(['a barrel holds re-exports only']))
  it('hands a module to the function-module rule', () =>
    expect(checkModule('module', { ...base, exported: ['a', 'b'] })).toEqual([
      '2 functions (a, b); one function per module',
    ]))
})
