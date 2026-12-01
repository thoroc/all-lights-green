import { describe, expect, it } from 'bun:test'
import { checkFunctionModule } from './check-function-module'

describe('checkFunctionModule', () => {
  const base = { exported: [] as string[], local: [] as string[], calls: 0, reExportsOnly: false }
  it('passes one exported function', () => expect(checkFunctionModule({ ...base, exported: ['a'] })).toEqual([]))
  it('passes a data module', () => expect(checkFunctionModule(base)).toEqual([]))
  it('fails two functions', () =>
    expect(checkFunctionModule({ ...base, exported: ['a', 'b'] })).toEqual([
      '2 functions (a, b); one function per module',
    ]))
  it('fails a local helper beside the exported function', () =>
    expect(checkFunctionModule({ ...base, exported: ['a'], local: ['helper'] })).toEqual([
      '2 functions (a, helper); one function per module',
    ]))
  it('fails a function that is not exported', () =>
    expect(checkFunctionModule({ ...base, local: ['a'] })).toEqual(['function a is not exported']))
  it('fails a top-level call', () =>
    expect(checkFunctionModule({ ...base, exported: ['a'], calls: 1 })).toEqual([
      '1 top-level call; only entry, step and support modules may call at the top level',
    ]))
})
