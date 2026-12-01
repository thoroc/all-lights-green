import { describe, expect, it } from 'bun:test'
import { runChecks } from './run-checks'

describe('runChecks', () => {
  const exists = (path: string) => path === 'src/hero/hero-state.test.ts'

  it('returns nothing for clean files', () =>
    expect(
      runChecks(
        [
          {
            path: 'src/hero/hero-state.ts',
            source: 'import { a } from "../progress";\nexport const heroState = () => a;',
          },
        ],
        { exists },
      ),
    ).toEqual([]))
  it('reports each problem with its file', () =>
    expect(
      runChecks([{ path: 'src/hero/render-hero.ts', source: 'export const a = () => 1;\nexport const b = () => 2;' }], {
        exists,
      }),
    ).toEqual(['src/hero/render-hero.ts: 2 functions (a, b); one function per module']))
  it('reports a file that does not parse', () =>
    expect(runChecks([{ path: 'src/x.ts', source: 'export const = ;' }], { exists })[0]).toStartWith('src/x.ts: '))
})
