import { describe, expect, it } from 'bun:test'
import { functionModules } from './function-modules'

describe('functionModules', () => {
  it("reads each function module once, sorted, from ast-grep's JSON", () =>
    expect(
      functionModules(
        JSON.stringify([
          { file: 'src/b.ts', ruleId: 'function-module' },
          { file: 'src/a.ts', ruleId: 'function-module' },
          { file: 'src/b.ts', ruleId: 'function-module' },
        ]),
      ),
    ).toEqual(['src/a.ts', 'src/b.ts']))
  it('reads empty output as no modules', () => expect(functionModules('')).toEqual([]))
})
