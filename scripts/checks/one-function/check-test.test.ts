import { describe, expect, it } from 'bun:test'
import { checkTest } from './check-test'

describe('checkTest', () => {
  const base = { exported: [] as string[], local: [] as string[], calls: 1, reExportsOnly: false }
  it('passes describe blocks', () => expect(checkTest(base)).toEqual([]))
  it('fails a top-level helper', () =>
    expect(checkTest({ ...base, local: ['makeSave'] })).toEqual([
      'a test holds no top-level function (makeSave); move it to a module of its own',
    ]))
})
