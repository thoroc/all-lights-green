import { describe, expect, it } from 'bun:test'
import { deepImports } from './deep-imports'

describe('deepImports', () => {
  const folders = new Set(['src/progress', 'src/hero'])
  const isDirectory = (path: string) => folders.has(path)

  it('allows a file in the same folder', () =>
    expect(deepImports('src/hero/render-hero.ts', 'import { heroState } from "./hero-state";', isDirectory)).toEqual(
      [],
    ))
  it('allows another folder through its barrel', () =>
    expect(deepImports('src/hero/hero-state.ts', 'import { floorProgress } from "../progress";', isDirectory)).toEqual(
      [],
    ))
  it('allows packages', () =>
    expect(deepImports('src/main.ts', 'import { parseSync } from "oxc-parser";', isDirectory)).toEqual([]))
  it('fails a file inside another folder', () =>
    expect(
      deepImports('src/hero/hero-state.ts', 'import { floorProgress } from "../progress/floor-progress";', isDirectory),
    ).toEqual(['imports "../progress/floor-progress" from inside another folder; import the folder\'s barrel']))
  it('fails a re-export that reaches into another folder', () =>
    expect(deepImports('src/index.ts', 'export * from "./progress/floor-progress";', isDirectory)).toEqual([
      'imports "./progress/floor-progress" from inside another folder; import the folder\'s barrel',
    ]))
})
