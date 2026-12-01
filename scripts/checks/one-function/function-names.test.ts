import { describe, expect, it } from 'bun:test'
import { parseSync } from 'oxc-parser'
import type { AstNode } from './ast-node'
import { functionNames } from './function-names'

describe('functionNames', () => {
  const first = (source: string) => parseSync('a.ts', source).program.body[0] as unknown as AstNode

  it('names a function declaration', () => expect(functionNames(first('function a() {}'))).toEqual(['a']))
  it('names an overload signature', () => expect(functionNames(first('function a(x: string): string;'))).toEqual(['a']))
  it('names a class', () => expect(functionNames(first('class A {}'))).toEqual(['A']))
  it('names arrow and function-expression constants', () =>
    expect(functionNames(first('const a = () => 1, b = function () {}, c = 3'))).toEqual(['a', 'b']))
  it('names nothing for a plain constant or a type', () => {
    expect(functionNames(first('const LIMIT = 10'))).toEqual([])
    expect(functionNames(first('type T = string'))).toEqual([])
  })
  it('names nothing for no declaration', () => expect(functionNames(null)).toEqual([]))
})
