import { describe, expect, it } from 'bun:test'
import { parseSync } from 'oxc-parser'
import type { AstNode } from './ast-node'
import { classifyStatement } from './classify-statement'

describe('classifyStatement', () => {
  const first = (source: string) => parseSync('a.ts', source).program.body[0] as unknown as AstNode

  it('skips an import', () => expect(classifyStatement(first('import { a } from "./a"')).kind).toBe('skip'))
  it('sees a named re-export', () => expect(classifyStatement(first('export { a } from "./a"')).kind).toBe('reexport'))
  it('sees an export-all', () => expect(classifyStatement(first('export * from "./a"')).kind).toBe('reexport'))
  it('sees a top-level call', () => expect(classifyStatement(first('Given("a", () => {})')).kind).toBe('call'))
  it('names an exported function', () =>
    expect(classifyStatement(first('export const a = () => 1'))).toEqual({ kind: 'other', exported: ['a'], local: [] }))
  it('names a local function', () =>
    expect(classifyStatement(first('function a() {}'))).toEqual({ kind: 'other', exported: [], local: ['a'] }))
  it('names a default export', () =>
    expect(classifyStatement(first('export default () => 1'))).toEqual({
      kind: 'other',
      exported: ['default'],
      local: [],
    }))
})
