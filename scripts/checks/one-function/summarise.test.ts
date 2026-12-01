import { describe, expect, it } from 'bun:test'
import { summarise } from './summarise'

describe('summarise', () => {
  it('counts an exported arrow const as one exported function', () => {
    expect(summarise('a.ts', 'export const a = (n: number) => n + 1;')).toEqual({
      exported: ['a'],
      local: [],
      calls: 0,
      reExportsOnly: false,
    })
  })
  it('counts an exported function declaration', () => {
    expect(summarise('a.ts', 'export function a() { return 1; }').exported).toEqual(['a'])
  })
  it('counts an overload set once', () => {
    const source =
      'export function a(x: string): string;\nexport function a(x: number): number;\nexport function a(x: unknown) { return x; }'
    expect(summarise('a.ts', source).exported).toEqual(['a'])
  })
  it('counts a class as a function', () => {
    expect(summarise('a.ts', 'export class A {}').exported).toEqual(['A'])
  })
  it('counts a default export as a function', () => {
    expect(summarise('a.ts', 'export default () => 1;').exported).toEqual(['default'])
  })
  it('lists a function that is not exported as local', () => {
    expect(summarise('a.ts', 'const helper = () => 1;\nexport const a = () => helper();').local).toEqual(['helper'])
  })
  it('ignores types and plain constants', () => {
    expect(summarise('a.ts', 'export type T = string;\nexport const LIMIT = 10;\ninterface I { a: number }')).toEqual({
      exported: [],
      local: [],
      calls: 0,
      reExportsOnly: false,
    })
  })
  it('counts top-level calls', () => {
    expect(summarise('a.ts', 'import { Given } from "x";\nGiven("a", () => {});').calls).toBe(1)
  })
  it('does not count callbacks written inline inside a function', () => {
    expect(summarise('a.ts', 'export const a = (xs: number[]) => xs.map((x) => x * 2);').exported).toEqual(['a'])
  })
  it('sees a barrel as re-exports only', () => {
    expect(
      summarise('index.ts', 'export { a } from "./a";\nexport * from "./b";\nexport type { T } from "./t";')
        .reExportsOnly,
    ).toBe(true)
  })
  it('reports a parse error', () => {
    expect(() => summarise('a.ts', 'export const = ;')).toThrow('a.ts')
  })
})
